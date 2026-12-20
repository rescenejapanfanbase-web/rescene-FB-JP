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
  function ranking(campaign, config) {
    const host = $("#surveyRanking");
    const empty = $("#surveyRankingEmpty");
    host.replaceChildren();
    const rows = Array.isArray(campaign?.ranking) ? campaign.ranking.slice(0, 5) : [];
    hidden(empty, rows.length > 0);
    if (!rows.length) return;
    const maxVotes = Math.max(...rows.map((item) => Number(item.votes || 0)), 1);
    rows.forEach((item, index) => {
      const row = document.createElement("article");
      row.className = "survey-ranking-row";
      const rank = node("span", "survey-rank-number", String(index + 1));
      const body = document.createElement("div"); body.className = "survey-rank-body";
      const top = document.createElement("div"); top.className = "survey-rank-top";
      top.append(node("strong", "survey-rank-song", item.name || "—"), node("span", "survey-rank-votes", I18N ? I18N.votesRate(item.votes, percent(item.respondentRate)) : `${number(item.votes)}票 · 選択率 ${percent(item.respondentRate)}`));
      const track = document.createElement("div"); track.className = "survey-rank-track";
      const fill = document.createElement("span"); fill.className = "survey-rank-fill"; fill.style.width = `${Math.max(2, (Number(item.votes || 0) / maxVotes) * 100)}%`; track.append(fill);
body.append(top, track); row.append(rank, body); host.append(row);
    });
  }
  function ratings(campaign) {
    const section = $("#surveyRatingsSection"), host = $("#surveyRatings"); host.replaceChildren();
    const rows = Array.isArray(campaign?.ratings) ? campaign.ratings : [];
    hidden(section, rows.length === 0);
    rows.forEach((item) => {
      const card = document.createElement("article"); card.className = "card survey-rating-card";
      const value = item.average == null ? "—" : Number(item.average).toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
      card.append(node("small", "", item.label || t("rating")), node("strong", "", value), node("span", "", I18N ? I18N.ratingResponses(number(item.count)) : `${number(item.count)}件の回答`));
      host.append(card);
    });
  }
  function members(campaign) {
    const section = $("#surveyMembersSection"), host = $("#surveyMembers"); host.replaceChildren();
    const rows = Array.isArray(campaign?.memberDistribution) ? campaign.memberDistribution : [];
    hidden(section, rows.length === 0); if (!rows.length) return;
    const maxVotes = Math.max(...rows.map((item) => Number(item.votes || 0)), 1);
    rows.forEach((item) => {
      const row = document.createElement("div"); row.className = "survey-member-row";
      const top = document.createElement("div"); top.className = "survey-member-top";
      top.append(node("strong", "", item.name || "—"), node("span", "", I18N ? I18N.votesOnly(item.votes, percent(item.respondentRate)) : `${number(item.votes)}票 · ${percent(item.respondentRate)}`));
      const track = document.createElement("div"); track.className = "survey-member-track";
      const fill = document.createElement("span"); fill.style.width = `${Math.max(2, (Number(item.votes || 0) / maxVotes) * 100)}%`; track.append(fill);
      row.append(top, track); host.append(row);
    });
  }
  const COMMENTS_INITIAL = 5, COMMENTS_STEP = 10;
  let commentsShown = COMMENTS_INITIAL;
  function comments(campaign) {
    const section = $("#surveyCommentsSection"), host = $("#surveyComments"); host.replaceChildren();
    const rows = Array.isArray(campaign?.publicComments) ? campaign.publicComments : [];
    hidden(section, rows.length === 0);
    rows.slice(0, commentsShown).forEach((item) => {
      const card = document.createElement("article"); card.className = "card survey-comment-card";
      const text = node("p", "survey-comment-text", item.text || "");
      text.dataset.noI18n = "true";
      const meta = document.createElement("div"); meta.className = "survey-comment-meta"; meta.append(node("strong", "", item.author || t("anonymous")), node("span", "", item.date || ""));
      card.append(text, meta);
      const target = I18N ? I18N.lang() : "ja";
      if (target !== "ja" && item.text) {
        const actions = document.createElement("div"); actions.className = "survey-comment-actions";
        const button = node("button", "survey-translate-button", t("translate")); button.type = "button";
        const note = node("span", "survey-translate-note", ""); note.hidden = true;
        let translated = "", showing = false, busy = false;
        button.addEventListener("click", async () => {
          if (busy) return;
          if (showing) { text.textContent = item.text; button.textContent = t("translate"); note.hidden = true; showing = false; return; }
          if (!translated) {
            busy = true; button.disabled = true; button.textContent = t("translating");
            try { translated = await I18N.translateComment(item.text, target); }
            catch { button.textContent = t("translateError"); busy = false; button.disabled = false; return; }
            busy = false; button.disabled = false;
          }
          text.textContent = translated; button.textContent = t("original");
          note.textContent = t("machine"); note.hidden = false; showing = true;
        });
        actions.append(button, note); card.append(actions);
      }
      host.append(card);
    });
    const wrap = $("#surveyCommentsMoreWrap"), button = $("#surveyCommentsMore");
    if (!wrap || !button) return;
    const remaining = rows.length - commentsShown;
    hidden(wrap, rows.length <= COMMENTS_INITIAL);
    if (remaining > 0) {
      button.textContent = I18N ? I18N.moreLabel(number(remaining)) : `もっと見る（あと${number(remaining)}件）`;
      button.onclick = () => { commentsShown += COMMENTS_STEP; comments(campaign); window.dispatchEvent(new CustomEvent("rescene:content-rendered")); };
    } else {
      button.textContent = t("close");
      button.onclick = () => { commentsShown = COMMENTS_INITIAL; comments(campaign); window.dispatchEvent(new CustomEvent("rescene:content-rendered")); };
    }
  }
  function campaign(campaign, config, payload) {
    $("#surveyResponseCount").textContent = number(campaign?.responseCount);
$("#surveyLastSync").textContent = dateTime(payload.generatedAt);
    $("#surveyLastResponse").textContent = campaign?.lastResponseAt ? dateTime(campaign.lastResponseAt) : "—";
    $("#surveyRankingTitle").textContent = I18N && I18N.lang() !== "ja" ? t("rankingTitle") : (config.rankingTitle || "結果ランキング");
    $("#surveyRankingDescription").textContent = I18N && I18N.lang() !== "ja" ? t("rankingDesc") : (config.rankingDescription || "回答者が選択した項目を集計しています。");
    const fullButton = $("#surveyFullRankingButton");
    if (fullButton) fullButton.href = `survey-ranking.html?campaign=${encodeURIComponent(campaign?.name || "")}`;
    commentsShown = COMMENTS_INITIAL;
    ranking(campaign, config); ratings(campaign); members(campaign); comments(campaign);
  }
  function form(config) {
    const cta = $("#surveyFormCta"), button = $("#surveyFormButton"), status = $("#surveyFormStatus");
    const url = String(config.formUrl || "").trim(); const open = String(config.formStatus || "open").toLowerCase() === "open";
    if (!url) { hidden(cta, true); return; }
    hidden(cta, false); button.href = url; button.textContent = open ? t("answer") : t("viewForm"); status.textContent = open ? t("open") : t("closed"); status.dataset.status = open ? "open" : "closed";
  }
  function render(payload, config) {
    state = { payload, config };
    const campaigns = Array.isArray(payload?.campaigns) ? payload.campaigns : [];
    $("#surveyTitle").textContent = I18N && I18N.lang() !== "ja" ? t("survey") : (payload?.surveyTitle || config.surveyTitle || "RESCENE アンケート");
    const minutes = Number(config.updateIntervalMinutes || payload?.meta?.updateIntervalMinutes || 60);
    $("#surveyAutoUpdate").textContent = I18N ? I18N.autoUpdate(minutes) : `${minutes}分ごとに自動集計`;
    form(config);
    if (!campaigns.length) { hidden($("#surveyLoading"), true); hidden($("#surveyDataError"), false); $("#surveyDataError").textContent = t("noData"); return; }
    const selectWrap = $("#surveyCampaignWrap"), select = $("#surveyCampaign"); select.replaceChildren();
    campaigns.forEach((item) => { const option = document.createElement("option"); option.value = item.name; option.textContent = I18N ? I18N.campaignName(item.name) : item.name; select.append(option); });
    const requested = new URLSearchParams(location.search).get("campaign");
    const active = campaigns.find((item) => item.name === requested) || campaigns.find((item) => item.name === payload.activeCampaign) || campaigns[0]; select.value = active.name; hidden(selectWrap, campaigns.length <= 1); campaign(active, config, payload);
    select.addEventListener("change", () => { campaign(campaigns.find((item) => item.name === select.value) || campaigns[0], config, payload); window.dispatchEvent(new CustomEvent("rescene:content-rendered")); });
    hidden($("#surveyLoading"), true); window.dispatchEvent(new CustomEvent("rescene:content-rendered"));
  }
  async function main() {
    let config = {}, payload = fallback; hidden($("#surveyDataError"), true);
    try {
      const [freshConfig, freshPayload] = await Promise.all([getJson("data/survey-config.json"), getJson("data/survey-results.json")]); config = freshConfig || {}; payload = freshPayload || fallback;
    } catch (error) {
      try { config = await getJson("data/survey-config.json"); } catch {}
      if (!payload) { hidden($("#surveyLoading"), true); hidden($("#surveyDataError"), false); $("#surveyDataError").textContent = t("loadError"); console.error(error); return; }
    }
    render(payload, config);
  }
  document.addEventListener("rescene:language-changed", () => { if (state) render(state.payload, state.config); });
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", main, { once: true }) : main();
})();
