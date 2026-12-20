(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const fallback = window.RESCENE_SURVEY_RESULTS || null;
  const I18N = window.RESCENE_SURVEY_I18N;
  const t = (key) => I18N ? I18N.t(key) : key;
  let state = null;
  const number = (value) => Number(value || 0).toLocaleString("ja-JP");
  const percent = (value) => `${Number(value || 0).toFixed(1).replace(/\.0$/, "")}%`;
  const dateTime = (value) => {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return new Intl.DateTimeFormat("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).format(date);
  };
  const node = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    el.textContent = text;
    return el;
  };
  const hidden = (el, value) => { if (el) el.hidden = Boolean(value); };
  async function getJson(path) {
    const sep = path.includes("?") ? "&" : "?";
    const response = await fetch(`${path}${sep}t=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
    return response.json();
  }
  function campaign(campaign, payload) {
    $("#surveyResponseCount").textContent = number(campaign?.responseCount);
    $("#surveyLastSync").textContent = dateTime(payload.generatedAt);
    $("#surveyLastResponse").textContent = campaign?.lastResponseAt ? dateTime(campaign.lastResponseAt) : "—";
    $("#surveyFullRankingTitle").textContent = campaign?.name ? `${I18N ? I18N.campaignName(campaign.name) : campaign.name} ${t("fullRanking")}` : t("fullRanking");
    const back = $("#surveyBackButton");
    if (back) back.href = `survey.html?campaign=${encodeURIComponent(campaign?.name || "")}`;
    const host = $("#surveyFullRanking"), empty = $("#surveyRankingEmpty");
    host.replaceChildren();
    const rows = Array.isArray(campaign?.fullRanking) && campaign.fullRanking.length
      ? campaign.fullRanking
      : (Array.isArray(campaign?.ranking) ? campaign.ranking.map((item, index) => ({ rank: index + 1, ...item })) : []);
    hidden(empty, rows.length > 0);
    const maxVotes = Math.max(...rows.slice(0, 5).map((item) => Number(item.votes || 0)), 1);
    rows.forEach((item, index) => {
      const rankValue = Number(item.rank || index + 1);
      const row = document.createElement("article");
      row.className = "survey-ranking-row" + (rankValue > 5 ? " survey-ranking-row-compact" : "");
      const rank = node("span", "survey-rank-number", String(rankValue));
      const body = document.createElement("div"); body.className = "survey-rank-body";
      const top = document.createElement("div"); top.className = "survey-rank-top";
      top.append(node("strong", "survey-rank-song", item.name || "—"));
      if (rankValue <= 5 && item.votes != null) {
        top.append(node("span", "survey-rank-votes", I18N ? I18N.votesRate(item.votes, percent(item.respondentRate)) : `${number(item.votes)}票 · 選択率 ${percent(item.respondentRate)}`));
      }
      body.append(top);
      if (rankValue <= 5 && item.votes != null) {
        const track = document.createElement("div"); track.className = "survey-rank-track";
        const fill = document.createElement("span"); fill.className = "survey-rank-fill";
        fill.style.width = `${Math.max(2, (Number(item.votes || 0) / maxVotes) * 100)}%`;
        track.append(fill); body.append(track);
      }
      row.append(rank, body); host.append(row);
    });
  }
  function render(payload, config) {
    state = { payload, config };
    const campaigns = Array.isArray(payload?.campaigns) ? payload.campaigns : [];
    const minutes = Number(config.updateIntervalMinutes || payload?.meta?.updateIntervalMinutes || 60);
    $("#surveyAutoUpdate").textContent = I18N ? I18N.autoUpdate(minutes) : `${minutes}分ごとに自動集計`;
    if (!campaigns.length) { hidden($("#surveyLoading"), true); hidden($("#surveyDataError"), false); $("#surveyDataError").textContent = t("noData"); return; }
    const selectWrap = $("#surveyCampaignWrap"), select = $("#surveyCampaign"); select.replaceChildren();
    campaigns.forEach((item) => { const option = document.createElement("option"); option.value = item.name; option.textContent = I18N ? I18N.campaignName(item.name) : item.name; select.append(option); });
    const requested = new URLSearchParams(location.search).get("campaign");
    const active = campaigns.find((item) => item.name === requested) || campaigns.find((item) => item.name === payload.activeCampaign) || campaigns[0];
    select.value = active.name; hidden(selectWrap, campaigns.length <= 1); campaign(active, payload);
    select.addEventListener("change", () => {
      campaign(campaigns.find((item) => item.name === select.value) || campaigns[0], payload);
      history.replaceState(null, "", `survey-ranking.html?campaign=${encodeURIComponent(select.value)}`);
      window.dispatchEvent(new CustomEvent("rescene:content-rendered"));
    });
    hidden($("#surveyLoading"), true); window.dispatchEvent(new CustomEvent("rescene:content-rendered"));
  }
  async function main() {
    let config = {}, payload = fallback; hidden($("#surveyDataError"), true);
    try {
      const [freshConfig, freshPayload] = await Promise.all([getJson("data/survey-config.json"), getJson("data/survey-results.json")]);
      config = freshConfig || {}; payload = freshPayload || fallback;
    } catch (error) {
      try { config = await getJson("data/survey-config.json"); } catch {}
      if (!payload) { hidden($("#surveyLoading"), true); hidden($("#surveyDataError"), false); $("#surveyDataError").textContent = t("loadError"); console.error(error); return; }
    }
    render(payload, config);
  }
  document.addEventListener("rescene:language-changed", () => { if (state) render(state.payload, state.config); });
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", main, { once: true }) : main();
})();
