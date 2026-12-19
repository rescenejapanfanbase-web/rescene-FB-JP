#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

run_step() {
  local label="$1"
  shift
  echo
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo "▶ ${label}"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  "$@"
}

if [[ "${SKIP_SCHEDULE_SYNC:-0}" == "1" ]]; then
  echo
  echo "ℹ 自動実行ではスケジュール専用ワークフローへ同期を任せます。"
else
  run_step "Notion スケジュール" node scripts/sync-notion.mjs
  run_step "Plus Chat スケジュール" python3 scripts/sync-pluschat-schedule.py --production --months-ahead 1
  run_step "スケジュール統合" node scripts/merge-schedules.mjs
fi
run_step "Notion ニュース" node scripts/sync-notion-news.mjs
run_step "Notion 音楽記録" node scripts/sync-notion-records.mjs
run_step "ニュース画像参照の補正" node scripts/sanitize-news-images.mjs
run_step "Notion ディスコグラフィ" node scripts/sync-notion-discography.mjs
run_step "Notion メンバー" node scripts/sync-notion-members.mjs
run_step "Notion About" node scripts/sync-notion-about.mjs
run_step "Notion 掛け声" node scripts/sync-notion-chants.mjs
run_step "Notion 投票ガイド" node scripts/sync-notion-voting.mjs
run_step "Notion ストリーミング" node scripts/sync-notion-streaming.mjs
run_step "Notion 公式リンク" node scripts/sync-notion-official-links.mjs
run_step "Notion お問い合わせ" node scripts/sync-notion-contact.mjs
run_step "Notion ホーム・共通表示" node scripts/sync-notion-homepage.mjs
run_step "Notion アンケート集計" node scripts/sync-notion-survey.mjs
if [[ "${SKIP_YOUTUBE_SYNC:-0}" == "1" ]]; then
  echo
  echo "ℹ 自動実行ではYouTube専用ワークフローへ同期を任せます。"
else
  run_step "YouTube 全動画" node scripts/sync-youtube-channels.mjs
fi
run_step "MV一覧" node scripts/sync-mv.mjs
run_step "ニュース関連記事・SNS投稿文" node scripts/generate-news-extras.mjs
run_step "生成後ニュース画像参照の再確認" node scripts/sanitize-news-images.mjs
run_step "サイト更新履歴" python3 scripts/generate-site-updates.py
run_step "日本語・韓国語・英語カタログ" node scripts/build-language-catalog.mjs
run_step "アクセス解析設定" python3 scripts/generate-analytics-config.py
run_step "ホーム用ガイド更新情報" node scripts/generate-home-guides.mjs
run_step "カレンダーICS" node scripts/calendar-ics.mjs
run_step "SEO・記事・OGP・サイトマップ" python3 scripts/generate-seo.py
run_step "共通ヘッダー・フッター" python3 scripts/sync-site-shell.py
run_step "画像の表示領域確保" python3 scripts/add-image-dimensions.py
run_step "画像最適化" python3 scripts/optimize-images.py
run_step "PWA・オフラインキャッシュ" python3 scripts/generate-pwa.py
run_step "公開前品質検査" bash ./scripts/run-prepublish-checks.sh

echo
printf '✅ 全コンテンツの同期・生成・検査が完了しました。\n'
