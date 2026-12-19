#!/usr/bin/env python3
"""Record how the Korean-chart workflow was triggered.

This makes it possible to distinguish a scheduled run from a manual or push run
by reading data/korean-chart-sync-status.json.

It also piggybacks the Notion survey aggregation onto this workflow's hourly
schedule: the dedicated survey workflow shares the site-content-write
concurrency group and its scheduled runs get thinned out, while this workflow
runs every hour in its own group. Survey failures never fail the chart sync;
they are logged and left to the next run.
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
STATUS_PATH = ROOT / "data" / "korean-chart-sync-status.json"
KST = ZoneInfo("Asia/Seoul")
SURVEY_PATHS = ["data/survey-results.json", "data/survey-results-data.js"]


def _survey_payload(path: Path):
    """Survey results JSON without generatedAt, for change detection."""
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None
    if isinstance(data, dict):
        data.pop("generatedAt", None)
    return data


def _run(command, timeout):
    return subprocess.run(
        command, cwd=ROOT, capture_output=True, text=True, timeout=timeout
    )


def sync_survey_results() -> None:
    """Aggregate the survey and push it if it changed. Never raises."""
    try:
        if os.getenv("GITHUB_ACTIONS") != "true":
            return
        if os.getenv("RUN_EVENT_NAME", "").strip() not in ("schedule", "workflow_dispatch"):
            return
        if not os.getenv("NOTION_TOKEN", "").strip():
            print("アンケート集計: NOTION_TOKEN がないためスキップします。")
            return
        node = shutil.which("node")
        if not node:
            print("アンケート集計: node がないためスキップします。")
            return

        paths = [ROOT / path for path in SURVEY_PATHS]
        before = _survey_payload(paths[0])
        originals = [path.read_bytes() if path.exists() else None for path in paths]

        def restore() -> None:
            for path, content in zip(paths, originals):
                if content is not None:
                    path.write_bytes(content)

        result = _run([node, "scripts/sync-notion-survey.mjs"], timeout=180)
        if result.stdout.strip():
            print(result.stdout.strip())
        if result.returncode != 0:
            restore()
            print(
                "::warning title=アンケート集計失敗::"
                f"exit={result.returncode} {result.stderr.strip()[:500]}"
            )
            return

        if _survey_payload(paths[0]) == before:
            # Only generatedAt moved; keep the committed files as they are.
            restore()
            print("アンケート集計: 変化なし。")
            return

        _run(["git", "add", "--", *SURVEY_PATHS], timeout=60)
        staged = _run(
            ["git", "diff", "--cached", "--quiet", "--", *SURVEY_PATHS], timeout=60
        )
        if staged.returncode == 0:
            print("アンケート集計: 変化なし。")
            return
        commit = _run(
            [
                "git",
                "-c", "user.name=github-actions[bot]",
                "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com",
                "commit",
                "-m", "chore: sync Notion survey results (hourly)",
                "--", *SURVEY_PATHS,
            ],
            timeout=60,
        )
        if commit.returncode != 0:
            _run(["git", "reset", "--quiet", "--", *SURVEY_PATHS], timeout=60)
            restore()
            print(
                "::warning title=アンケート集計コミット失敗::"
                f"{(commit.stdout + commit.stderr).strip()[:500]}"
            )
            return
        branch = os.getenv("GITHUB_REF_NAME", "").strip() or "main"
        push = _run(["git", "push", "origin", f"HEAD:{branch}"], timeout=120)
        if push.returncode != 0:
            # The chart commit that follows may still carry this commit, and
            # the workflow retry loop re-runs this script after a reset.
            print(
                "::warning title=アンケート集計プッシュ失敗::"
                f"{(push.stdout + push.stderr).strip()[:500]}"
            )
            return
        print("アンケート集計: 反映しました。")
    except Exception as error:  # never break the chart sync
        print(f"::warning title=アンケート集計失敗::{error}")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--charts", default="")
    args = parser.parse_args()

    if not STATUS_PATH.exists():
        raise RuntimeError(f"同期ステータスがありません: {STATUS_PATH}")

    data = json.loads(STATUS_PATH.read_text(encoding="utf-8"))
    event_name = os.getenv("RUN_EVENT_NAME", "").strip()
    event_schedule = os.getenv("RUN_EVENT_SCHEDULE", "").strip()
    charts = [item.strip() for item in args.charts.split(",") if item.strip()]

    data["automation"] = {
        "eventName": event_name,
        "scheduled": event_name == "schedule",
        "schedule": event_schedule,
        "resolvedCharts": charts,
        "runId": os.getenv("RUN_ID", "").strip(),
        "runNumber": os.getenv("RUN_NUMBER", "").strip(),
        "runAttempt": os.getenv("RUN_ATTEMPT", "").strip(),
        "sha": os.getenv("RUN_SHA", "").strip(),
        "completedAt": datetime.now(KST).replace(microsecond=0).isoformat(),
    }

    temporary = STATUS_PATH.with_suffix(".json.tmp")
    temporary.write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    temporary.replace(STATUS_PATH)

    print(
        "実行情報記録: "
        f"event={event_name or '-'} "
        f"schedule={event_schedule or '-'} "
        f"charts={','.join(charts) or '-'}"
    )
    sync_survey_results()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
