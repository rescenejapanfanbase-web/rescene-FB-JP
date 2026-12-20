(() => {
  "use strict";
  const lang = () => {
    let saved = "";
    try { saved = localStorage.getItem("rescene-language") || ""; } catch {}
    const current = document.documentElement.dataset.language || saved;
    return current === "kr" ? "ko" : current === "eng" ? "en" : "ja";
  };
  const S = {
    ja: {
      survey: "アンケート", responses: "回答数", latest: "最新回答", lastSync: "最終集計",
      intro: "RESCENE JAPAN FANBASEで実施しているアンケートの結果を公開しています。企画を選んで、過去の結果も見られます。",
      rankingIntro: "好きな曲アンケートの全曲順位です。票数・選択率は5位まで表示し、6位以降は順位のみ掲載しています。",
      open: "現在受付中", closed: "受付終了", formTitle: "あなたの回答もぜひ教えてください！", formText: "回答フォームから送信できます。",
      answer: "アンケートに回答する", viewForm: "回答フォームを見る", rankingTitle: "結果ランキング",
      rankingDesc: "アンケートで選ばれた項目のうち、得票数上位5件を掲載しています。",
      campaign: "アンケート・企画", loading: "集計結果を読み込んでいます…", empty: "まだランキングを表示できる回答がありません。",
      fullButton: "全曲ランキングを見る", fullRanking: "全曲ランキング", ratings: "平均評価", members: "推しメンバー",
      comments: "みんなのコメント", commentsNote: "「サイト掲載許可」がONの回答のみ掲載します。", more: "もっと見る", close: "閉じる",
      method: "集計について", anonymous: "匿名REMINE", rating: "評価", back: "アンケート結果へ戻る",
      votesNote: "票数・選択率は5位までの表示です。", noData: "まだ集計対象の回答がありません。",
      loadError: "アンケート集計データを読み込めませんでした。時間をおいて再度お試しください。",
      translate: "翻訳を見る", original: "原文を見る", translating: "翻訳中…", translateError: "翻訳できませんでした。もう一度お試しください。",
      machine: "機械翻訳",
    },
    ko: {
      survey: "설문조사", responses: "응답 수", latest: "최근 응답", lastSync: "마지막 집계",
      intro: "RESCENE JAPAN FANBASE에서 진행하는 설문조사 결과를 공개하고 있습니다. 설문을 선택해 지난 결과도 볼 수 있습니다.",
      rankingIntro: "좋아하는 곡 설문의 전체 곡 순위입니다. 득표 수와 선택률은 5위까지만 표시하고, 6위부터는 순위만 공개합니다.",
      open: "현재 접수 중", closed: "접수 종료", formTitle: "여러분의 응답도 꼭 알려주세요!", formText: "응답 폼에서 제출할 수 있습니다.",
      answer: "설문조사에 응답하기", viewForm: "응답 폼 보기", rankingTitle: "결과 순위",
      rankingDesc: "설문에서 선택된 항목 중 득표 수 상위 5개를 공개하고 있습니다.",
      campaign: "설문조사·기획", loading: "집계 결과를 불러오는 중…", empty: "아직 순위를 표시할 수 있는 응답이 없습니다.",
      fullButton: "전체 곡 순위 보기", fullRanking: "전체 곡 순위", ratings: "평균 평가", members: "최애 멤버",
      comments: "모두의 댓글", commentsNote: "「사이트 게재 허가」가 ON인 응답만 게재합니다.", more: "더 보기", close: "닫기",
      method: "집계 안내", anonymous: "익명 REMINE", rating: "평가", back: "설문 결과로 돌아가기",
      votesNote: "득표 수와 선택률은 5위까지만 표시됩니다.", noData: "아직 집계 대상 응답이 없습니다.",
      loadError: "설문 집계 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
      translate: "번역 보기", original: "원문 보기", translating: "번역 중…", translateError: "번역하지 못했습니다. 다시 시도해 주세요.",
      machine: "기계 번역",
    },
    en: {
      survey: "Survey", responses: "Responses", latest: "Latest Response", lastSync: "Last Sync",
      intro: "Results from surveys run by RESCENE JAPAN FANBASE. Choose a survey to see past results too.",
      rankingIntro: "Full song ranking from the favorite song survey. Vote counts and selection rates are shown for the top 5 only; from 6th place, only the rank is shown.",
      open: "Now Open", closed: "Closed", formTitle: "We'd love to hear your answer too!", formText: "You can submit via the response form.",
      answer: "Answer the Survey", viewForm: "View Response Form", rankingTitle: "Results Ranking",
      rankingDesc: "Showing the top 5 most-voted items in the survey.",
      campaign: "Survey", loading: "Loading results…", empty: "There are no responses to rank yet.",
      fullButton: "View Full Song Ranking", fullRanking: "Full Song Ranking", ratings: "Average Ratings", members: "Favorite Member",
      comments: "Fan Comments", commentsNote: "Only responses with site publication permission turned on are shown.", more: "Show More", close: "Close",
      method: "About the Results", anonymous: "Anonymous REMINE", rating: "Rating", back: "Back to Survey Results",
      votesNote: "Vote counts and selection rates are shown for the top 5 only.", noData: "There are no responses to count yet.",
      loadError: "Could not load the survey results. Please try again later.",
      translate: "Translate", original: "Show original", translating: "Translating…", translateError: "Translation failed. Please try again.",
      machine: "Machine translation",
    },
  };
  const t = (key) => S[lang()][key] || S.ja[key] || key;
  const campaignName = (name) => {
    const text = String(name || "");
    const m = text.match(/^第(\d+)回\s*RESCENE好きな曲アンケート$/);
    if (!m) return text;
    if (lang() === "ko") return `제${m[1]}회 RESCENE 좋아하는 곡 설문조사`;
    if (lang() === "en") return `RESCENE Favorite Song Survey #${m[1]}`;
    return text;
  };
  const votesRate = (votes, rate) => {
    const v = Number(votes || 0).toLocaleString(lang() === "ko" ? "ko-KR" : lang() === "en" ? "en-US" : "ja-JP");
    if (lang() === "ko") return `${v}표 · 선택률 ${rate}`;
    if (lang() === "en") return `${v} votes · ${rate} selected`;
    return `${v}票 · 選択率 ${rate}`;
  };
  const votesOnly = (votes, rate) => {
    const v = Number(votes || 0).toLocaleString(lang() === "ko" ? "ko-KR" : lang() === "en" ? "en-US" : "ja-JP");
    if (lang() === "ko") return `${v}표 · ${rate}`;
    if (lang() === "en") return `${v} votes · ${rate}`;
    return `${v}票 · ${rate}`;
  };
  const autoUpdate = (minutes) => lang() === "ko" ? `${minutes}분마다 자동 집계` : lang() === "en" ? `Auto-counted every ${minutes} min` : `${minutes}分ごとに自動集計`;
  const moreLabel = (remaining) => lang() === "ko" ? `더 보기 (남은 ${remaining}개)` : lang() === "en" ? `Show More (${remaining} left)` : `もっと見る（あと${remaining}件）`;
  const ratingResponses = (count) => lang() === "ko" ? `응답 ${count}개` : lang() === "en" ? `${count} responses` : `${count}件の回答`;

  // Comment translation: only on button press. Chrome Translator API first,
  // MyMemory (CORS-enabled, per-user-IP free quota) as fallback. Cached locally.
  const CACHE_KEY = "rescene-survey-translation-v1";
  const loadCache = () => { try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); } catch { return {}; } };
  const saveCache = (cache) => {
    try {
      const keys = Object.keys(cache);
      if (keys.length > 200) keys.slice(0, keys.length - 200).forEach((k) => delete cache[k]);
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch {}
  };
  const byteLength = (s) => new TextEncoder().encode(s).length;
  const chunks = (text) => {
    const parts = String(text).split(/(?<=[。！？!?\n])/);
    const out = [];
    let current = "";
    const push = () => { if (current) out.push(current); current = ""; };
    for (const part of parts) {
      if (byteLength(part) > 450) {
        push();
        let rest = part;
        while (byteLength(rest) > 450) {
          let cut = 150;
          while (cut > 1 && byteLength(rest.slice(0, cut)) > 450) cut -= 10;
          out.push(rest.slice(0, cut)); rest = rest.slice(cut);
        }
        current = rest;
      } else if (byteLength(current + part) > 450) { push(); current = part; }
      else current += part;
    }
    push();
    return out.length ? out : [String(text)];
  };
  async function viaMyMemory(text, target) {
    const results = [];
    for (const chunk of chunks(text)) {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(chunk)}&langpair=ja%7C${target}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const translated = data?.responseData?.translatedText || "";
      if (String(data?.responseStatus) !== "200" || data?.quotaFinished || !translated || /MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID/i.test(translated)) {
        throw new Error("translation unavailable");
      }
      results.push(translated);
    }
    return results.join(target === "en" ? " " : "");
  }
  async function translateComment(text, target) {
    const cache = loadCache();
    const key = `${target}\u0000${text}`;
    if (cache[key]) return cache[key];
    let result = "";
    if ("Translator" in self) {
      try {
        const availability = await self.Translator.availability({ sourceLanguage: "ja", targetLanguage: target });
        if (availability !== "unavailable") {
          const translator = await self.Translator.create({ sourceLanguage: "ja", targetLanguage: target });
          result = await translator.translate(text);
          translator.destroy?.();
        }
      } catch { result = ""; }
    }
    if (!result) result = await viaMyMemory(text, target);
    if (!result || result === text) throw new Error("translation unavailable");
    cache[key] = result; saveCache(cache);
    return result;
  }
  window.RESCENE_SURVEY_I18N = { lang, t, campaignName, votesRate, votesOnly, autoUpdate, moreLabel, ratingResponses, translateComment };
})();
