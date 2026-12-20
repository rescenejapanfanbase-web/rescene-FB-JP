(()=>{
  'use strict';

  const LANGUAGES={
    jp:{label:'JP',html:'ja',target:'ja'},
    kr:{label:'KR',html:'ko',target:'ko'},
    eng:{label:'ENG',html:'en',target:'en'},
  };
  const STORAGE_KEY='rescene-language';
  const CACHE_KEY='rescene-i18n-cache-v1';
  const JAPANESE_RE=/[\u3040-\u30ff\u3400-\u9fff々〆〤]/;
  const ATTRS=['aria-label','title','placeholder','alt'];
  const SKIP_SELECTOR='script,style,noscript,svg,path,code,pre,textarea,[translate="no"],[data-no-i18n],.logo';

  const translations={
    en:{
      'ホーム':'Home','サイト内検索':'Site Search','RESCENEについて':'About RESCENE','メンバー':'Members','スケジュール':'Schedule','ニュース':'News','音楽':'Music','ディスコグラフィ':'Discography','MV一覧':'MV List','応援ガイド':'Support Guide','ストリーミング':'Streaming','投票ガイド':'Voting Guide','掛け声ガイド':'Fan Chant Guide','リンク':'Links','公式リンク':'Official Links','テーマ切り替え':'Switch theme','メニューを開く':'Open menu','モバイルナビゲーション':'Mobile navigation',
      'RESCENEを日本から応援する非公式ファンベースです。':'An unofficial fanbase supporting RESCENE from Japan.','公式情報はRESCENEおよび所属事務所・各主催者の案内もあわせてご確認ください。':'Please also check announcements from RESCENE, the agency, and event organizers for official information.',
      'すべて':'All','動画':'Videos','ショート':'Shorts','ライブ':'Live','チャンネル':'Channels','投稿動画一覧':'All Videos','チャンネルを見る ↗':'View Channel ↗','YouTubeで見る ↗':'Watch on YouTube ↗','最新動画を取得しています。':'Loading the latest video.','動画タイトルを検索':'Search video titles','さらに表示':'Load More','読み込み中':'Loading',
      '公式リンクを読み込んでいます。':'Loading official links.','リンクを探す':'Find Links','公式コミュニティ':'Official Community','公式SNS':'Official Social Media','音楽配信':'Music Platforms','外部サイトで見る ↗':'View External Site ↗','ページを見る →':'View Page →',
      'ディスコグラフィ絞り込み':'Discography filters','作品データを読み込んでいます。':'Loading release data.','スペシャル・デジタルシングル':'Special & Digital Singles','ミニアルバム':'Mini Albums','フルアルバム':'Full Albums','シングルアルバム':'Single Albums','公開作品はまだありません':'No releases are available yet','曲名未設定':'Untitled Track','タイトル未設定':'Untitled','ジャケット':'cover','最終同期':'Last synced',
      '基本情報':'Basic Information','名前に込められた世界観':'The Meaning Behind the Name','もう一度':'Once Again','記憶に残る場面':'A Scene to Remember','メンバープロフィール':'Member Profiles','詳しく見る →':'View Details →','5人のメンバーを知る':'Meet the Five Members','メンバーを見る':'View Members','詳細プロフィールを見る':'View Full Profile','生年月日':'Date of Birth','出身地':'Hometown','本名':'Real Name','メンバーカラー':'Member Color','詳細プロフィール':'Full Profiles','ページ上部へ ↑':'Back to Top ↑','プロフィールを見る →':'View Profiles →',
      '検索':'Search','検索キーワード':'Search keywords','キーワードを入力してください':'Enter a keyword','検索結果がありません':'No results found','さらに24件表示':'Show 24 more','外部サイトで見る':'View external site','ページが見つかりません':'Page Not Found','ホームへ戻る':'Back to Home','お問い合わせ':'Contact','連絡する':'Contact Us','返信について':'About Replies','掲載内容の訂正':'Content Corrections','企画・広告のご相談':'Projects & Advertising',
      'カテゴリー':'Category','楽曲別ガイド':'Song Guides','掛け声を見る →':'View Fan Chant →','公式':'Official','非公式':'Unofficial','公式掛け声動画を見る':'Watch Official Fan Chant Video','掛け声動画を見る':'Watch Fan Chant Video',
      'サービス別ガイド':'Guides by Service','すべてのサービス':'All Services','詳しい手順':'Detailed Steps','詳しい手順を見る ↓':'View Detailed Steps ↓','確認：':'Note:','このカテゴリーのガイドはありません。':'No guide is available in this category.','配信作品を見る':'View Releases','MV一覧を見る':'View MV List',
      '現在の投票案内':'Current Voting Information','音楽番組':'Music Shows','投票アプリ一覧':'Voting Apps','音楽番組のスコア配分':'Music Show Score Distribution','使用アプリ':'App','準備するもの':'What You Need','投票':'Voting','事前投票':'Pre-voting','リアルタイム投票':'Live Voting','最終確認':'Last Checked','投票早見表':'Voting Quick Guide','画像付き投票ガイド':'Voting Guide with Images','手順':'Step','画像なし':'No Image',
      'スケジュールを読み込んでいます。':'Loading schedule.','日本時間で表示':'Shown in Japan time','今日':'Today','前の月':'Previous month','次の月':'Next month','予定':'Event','登録済みの予定':'Scheduled Events','すべての予定をカレンダーで受け取る':'Subscribe to All Events',
      '最新ニュース':'Latest News','ニュース一覧へ →':'View All News →','詳細を見る →':'View Details →','ニュース一覧へ戻る':'Back to News','記事を見る':'Read Article','記事を見る ↗':'Read Article ↗','記事を読み込んでいます。':'Loading article.',
      '同期状況':'Sync Status','確認中':'Checking','正常':'Healthy','要確認':'Needs Review','最終同期実行':'Last Sync Run','データ変更日時':'Data Updated','実行頻度':'Frequency','実行方法':'Trigger','手動実行先 ↗':'Run Manually ↗','最新ログ ↗':'Latest Log ↗','公開ページ →':'Public Page →','管理リンク':'Management Link','Notion管理 ↗':'Manage in Notion ↗',
      '公式情報を見る':'View Official Information','すべて見る →':'View All →','初めて来た方へ':'New Here?','まず見るページ':'Start Here','RESCENEを知る':'About RESCENE','5人を知る':'Meet the Members','音楽を聴く':'Listen to the Music','一緒に応援する':'Support Together','グループのコンセプトと歩み':'Group concept and journey','アルバム・シングル・MV':'Albums, singles, and MVs','ストリーミングと投票の基本':'Streaming and voting basics','最近追加・更新したガイド':'Recently Added & Updated Guides','最新情報まとめ':'Latest Updates','最新情報を見る':'View Latest Updates','公式情報':'Official Information',
      '曜日':'Day','土':'Sat','日':'Sun','月':'Mon','火':'Tue','水':'Wed','木':'Thu','金':'Fri','誕生日':'Birthday','記念日':'Anniversary','イベント':'Event','放送・その他':'Broadcast & Other','お知らせ':'Notice','リリース':'Release',
      '記録':'Records','ファンサービスガイド':'Fan Service Guide','音楽番組1位獲得記録':'Music Show Wins','Melonチャート記録':'Melon Chart Records','楽曲別チャート記録':'Chart Records by Song','今月のスケジュール':'This Month’s Schedule','今日のスケジュール':'Today’s Schedule','月全体を表示':'Show Full Month','今日を表示':'Show Today','この日のスケジュールはありません。':'There are no events scheduled for this day.','この月に公開されている予定はありません。':'There are no published events for this month.','最終更新':'Last Updated','映像を見る ↗':'Watch Video ↗','関連リンクあり':'Related Link Available','詳細を見る':'View Details','Googleカレンダー':'Google Calendar','Apple・ICS':'Apple / ICS','この予定を共有':'Share This Event','共有':'Share','URLコピー':'Copy URL','音楽番組スケジュール':'Music Show Schedule','1週間の出演・投票タイミングをまとめた画像です。最新の予定は公式案内もあわせてご確認ください。':'A weekly overview of appearances and voting times. Please also check official announcements for the latest details.','掲載楽曲数':'Listed Tracks','通算1位回数':'Total Wins','日間最高順位':'Daily Peak','TOP100最高順位':'TOP100 Peak','獲得日':'Date Achieved','発売順':'Release Order','記録トップ':'Records Home','総獲得数と映像を見る →':'View Total Wins and Videos →','記録のカテゴリーへ戻る →':'Back to Record Categories →','公式映像をまとめて見る →':'View Official Videos →','公開作品':'Published releases','件':'items','人':'members','曲':'tracks','最終更新':'Last updated','読み込みエラー':'Load Error','再読み込み':'Reload','時間をおいて再読み込みしてください。':'Please try reloading later.',
      '受賞歴・ノミネート':'Awards & Nominations','メインナビゲーション':'Main navigation','パンくず':'Breadcrumb','アンケート':'Survey',
      '回答数':'Responses','最新回答':'Latest Response','最終集計':'Last Sync','結果ランキング':'Results Ranking',
      '全曲ランキング':'Full Song Ranking','全曲ランキングを見る':'View Full Song Ranking','みんなのコメント':'Fan Comments','集計について':'About the Results',
      '平均評価':'Average Ratings','推しメンバー':'Favorite Member','もっと見る':'Show More','閉じる':'Close',
      'アンケート実施中':'Survey Open','現在の回答数':'Current Responses','回答する':'Answer','結果を見る':'View Results',
      'アンケート結果を見る':'View Survey Results','アンケートに回答する':'Answer the Survey','アンケート結果へ戻る':'Back to Survey Results','現在受付中':'Now Open',
      '受賞':'Won','ノミネート':'Nominated','集計中':'Counting','授賞式の記録':'Award Ceremony Records',
      '音楽番組の1位を確認 →':'Check Music Show Wins →','Melon記録を見る →':'View Melon Records →','受賞歴を読み込んでいます。':'Loading awards…','公開作品数':'Releases',
      '最新リリース':'Latest Release','総収録曲数':'Total Tracks','カテゴリ別':'By Category','時系列':'Timeline',
      'カテゴリ':'Category','並び順':'Sort','新しい順':'Newest First','古い順':'Oldest First',
      '表示方法':'View','楽曲':'Songs','順位':'Rank','次の予定':'Next Event',
      '最新YouTube':'Latest YouTube','おすすめ':'Recommended','主な記録':'Key Records','記録を見る':'View Records',
      '受賞歴を見る →':'View Awards →','動画一覧 →':'All Videos →','一覧へ →':'View List →','ホームへ':'Back to Home',
      '掛け声を楽しむために':'Enjoying Fan Chants','掛け声データを読み込んでいます。':'Loading fan chant data…','公式Xを開く':'Open Official X','メンバーシップ・bubble案内':'Membership & bubble Guide',
      '公式SNS・音楽配信サービスを見る →':'View Official SNS & Music Services →','ファンベースへの連絡はこちら →':'Contact the Fanbase →','お気に入りを読み込んでいます。':'Loading favorites…','保存内容':'Saved Items',
      '韓国チャート':'Korean Charts','チャート':'Charts','最新順位':'Latest Rank','順位推移':'Rank History',
      '表示期間':'Period','全期間':'All Time','楽曲別':'By Song','圏外':'Out of Chart',
      '音源':'Digital','音盤':'Album Sales','現在チャートイン中':'Currently Charting','最新順位を見る →':'View Latest Ranks →',
      '1位獲得一覧':'List of Wins','1位獲得記録を見る →':'View Win Records →','音楽番組1位の概要':'Music Show Wins Overview','RESCENEの音楽番組1位獲得記録':'RESCENE Music Show Wins',
      'RESCENEの韓国チャート最新順位':'Latest Korean Chart Ranks for RESCENE','RESCENEのMelonチャート記録':'RESCENE Melon Chart Records','サイト更新履歴':'Site Updates','更新履歴を読み込んでいます。':'Loading updates…',
      'ニュースタイトルを検索':'Search news titles','公開ニュースを読み込んでいます。':'Loading news…','MV一覧を読み込んでいます。':'Loading MV list…','動画データを読み込んでいます。':'Loading video data…',
      'メンバーデータを読み込んでいます。':'Loading member data…','投票ガイドを読み込んでいます。':'Loading voting guide…','ストリーミングガイドを読み込んでいます。':'Loading streaming guide…','最新データを読み込んでいます。':'Loading latest data…',
      '検索データを準備しています':'Preparing search data','現在オフラインです':'You are offline','アプリをインストール':'Install App','Appleで購読':'Subscribe with Apple',
      'Googleで購読':'Subscribe with Google','ICSを保存':'Save ICS','購読用ICS':'Subscription ICS','韓国時間＝日本時間':'Korea time = Japan time',
      '事前投票':'Pre-voting','リアルタイム':'Live','投票券不要':'No ticket needed','アカウントを作成':'Create an Account',
      '投票通貨を集める':'Collect Voting Currency','音楽番組一覧':'Music Shows','韓国音楽番組の曜日一覧':'Korean Music Show Schedule by Day','投票するときの注意':'Voting Notes',
      '公式告知を優先':'Official announcements first','公式画面を優先':'Check the official screen first','作品情報・配信リンクを見る ↗':'View Release Info & Streaming Links ↗','1位獲得時の映像を見る ↗':'Watch the Winning Stage ↗',
      'メンバーのリアクションを見る ↗':'Watch Member Reactions ↗','公式情報はRESCENEおよび所属事務所・各主催者の案内もあわせてご確認ください。 ©':'Please also check announcements from RESCENE, the agency, and event organizers for official information. ©','アンケート結果は定期的に集計・更新しています。 ©':'Survey results are counted and updated regularly. ©','URLが変更されたか、ページが削除された可能性があります。':'The URL may have changed or the page may have been deleted.',
      '香りと記憶を結ぶ、RESCENEのコンセプトと歩み。':'The concept and journey of RESCENE, connecting scent and memory.','5人組ガールズグループ':'Five-member girl group','RESCENEと場面を共有するファンダム':'The fandom sharing every scene with RESCENE','掲載内容の訂正、情報提供、企画・広告に関するご連絡。':'Corrections, information, and project/advertising inquiries.',
      '内容によっては返信まで時間をいただく場合があります。':'Replies may take some time depending on the inquiry.','好きなメンバー、よく見る掛け声、投票ガイドをこの端末に保存します。アカウント登録や外部送信はありません。':'Save favorite members, fan chants, and voting guides on this device. No account or external sending.','RESCENEの作品をカテゴリー別・新しい順にまとめています。ニュースページのように、カテゴリーごとに絞り込みできます。':'RESCENE releases by category, newest first. Filter by category like the news page.','RESCENEのステージを一緒に楽しむための掛け声ページです。現場に持っていきやすいよう、楽曲ごとの画像をまとめています。':'Fan chant guide to enjoy RESCENE stages together, with images for each song.',
      'RESCENEのデビューからの授賞式での受賞・ノミネートをまとめています。音楽番組1位の記録は別ページでご覧いただけます。':'RESCENE award wins and nominations since debut. Music show wins are on a separate page.','楽曲とチャートを選択すると推移を表示します。':'Select a song and chart to see its history.','公式MV・スペシャル映像を作品別に確認できます。':'Official MVs and special videos by release.',
    },
    ko:{
      'ホーム':'홈','サイト内検索':'사이트 검색','RESCENEについて':'RESCENE 소개','メンバー':'멤버','スケジュール':'스케줄','ニュース':'뉴스','音楽':'음악','ディスコグラフィ':'디스코그래피','MV一覧':'MV 목록','応援ガイド':'응원 가이드','ストリーミング':'스트리밍','投票ガイド':'투표 가이드','掛け声ガイド':'응원법 가이드','リンク':'링크','公式リンク':'공식 링크','テーマ切り替え':'테마 전환','メニューを開く':'메뉴 열기','モバイルナビゲーション':'모바일 내비게이션',
      'RESCENEを日本から応援する非公式ファンベースです。':'일본에서 RESCENE을 응원하는 비공식 팬베이스입니다.','公式情報はRESCENEおよび所属事務所・各主催者の案内もあわせてご確認ください。':'공식 정보는 RESCENE, 소속사 및 각 주최 측의 안내도 함께 확인해 주세요.',
      'すべて':'전체','動画':'동영상','ショート':'쇼츠','ライブ':'라이브','チャンネル':'채널','投稿動画一覧':'업로드 영상 목록','チャンネルを見る ↗':'채널 보기 ↗','YouTubeで見る ↗':'YouTube에서 보기 ↗','最新動画を取得しています。':'최신 영상을 불러오는 중입니다.','動画タイトルを検索':'영상 제목 검색','さらに表示':'더 보기','読み込み中':'불러오는 중',
      '公式リンクを読み込んでいます。':'공식 링크를 불러오는 중입니다.','リンクを探す':'링크 찾기','公式コミュニティ':'공식 커뮤니티','公式SNS':'공식 SNS','音楽配信':'음원 플랫폼','外部サイトで見る ↗':'외부 사이트에서 보기 ↗','ページを見る →':'페이지 보기 →',
      'ディスコグラフィ絞り込み':'디스코그래피 필터','作品データを読み込んでいます。':'작품 데이터를 불러오는 중입니다.','スペシャル・デジタルシングル':'스페셜·디지털 싱글','ミニアルバム':'미니 앨범','フルアルバム':'정규 앨범','シングルアルバム':'싱글 앨범','公開作品はまだありません':'공개된 작품이 아직 없습니다','曲名未設定':'곡명 미설정','タイトル未設定':'제목 미설정','ジャケット':'재킷','最終同期':'마지막 동기화',
      '基本情報':'기본 정보','名前に込められた世界観':'이름에 담긴 세계관','もう一度':'다시 한번','記憶に残る場面':'기억에 남는 장면','メンバープロフィール':'멤버 프로필','詳しく見る →':'자세히 보기 →','5人のメンバーを知る':'다섯 멤버 알아보기','メンバーを見る':'멤버 보기','詳細プロフィールを見る':'상세 프로필 보기','生年月日':'생년월일','出身地':'출신지','本名':'본명','メンバーカラー':'멤버 컬러','詳細プロフィール':'상세 프로필','ページ上部へ ↑':'페이지 위로 ↑','プロフィールを見る →':'프로필 보기 →',
      '検索':'검색','検索キーワード':'검색어','キーワードを入力してください':'검색어를 입력해 주세요','検索結果がありません':'검색 결과가 없습니다','さらに24件表示':'24개 더 보기','外部サイトで見る':'외부 사이트에서 보기','ページが見つかりません':'페이지를 찾을 수 없습니다','ホームへ戻る':'홈으로 돌아가기','お問い合わせ':'문의','連絡する':'문의하기','返信について':'답변 안내','掲載内容の訂正':'게시 내용 수정','企画・広告のご相談':'기획·광고 문의',
      'カテゴリー':'카테고리','楽曲別ガイド':'곡별 가이드','掛け声を見る →':'응원법 보기 →','公式':'공식','非公式':'비공식','公式掛け声動画を見る':'공식 응원법 영상 보기','掛け声動画を見る':'응원법 영상 보기',
      'サービス別ガイド':'서비스별 가이드','すべてのサービス':'모든 서비스','詳しい手順':'상세 방법','詳しい手順を見る ↓':'상세 방법 보기 ↓','確認：':'확인:','このカテゴリーのガイドはありません。':'이 카테고리의 가이드가 없습니다.','配信作品を見る':'음원 보기','MV一覧を見る':'MV 목록 보기',
      '現在の投票案内':'현재 투표 안내','音楽番組':'음악방송','投票アプリ一覧':'투표 앱 목록','音楽番組のスコア配分':'음악방송 점수 배점','使用アプリ':'사용 앱','準備するもの':'준비물','投票':'투표','事前投票':'사전 투표','リアルタイム投票':'실시간 투표','最終確認':'최종 확인','投票早見表':'투표 요약표','画像付き投票ガイド':'이미지 투표 가이드','手順':'단계','画像なし':'이미지 없음',
      'スケジュールを読み込んでいます。':'스케줄을 불러오는 중입니다.','日本時間で表示':'일본 시간 기준','今日':'오늘','前の月':'이전 달','次の月':'다음 달','予定':'일정','登録済みの予定':'등록된 일정','すべての予定をカレンダーで受け取る':'모든 일정을 캘린더로 받기',
      '最新ニュース':'최신 뉴스','ニュース一覧へ →':'뉴스 목록 →','詳細を見る →':'자세히 보기 →','ニュース一覧へ戻る':'뉴스 목록으로 돌아가기','記事を見る':'기사 보기','記事を見る ↗':'기사 보기 ↗','記事を読み込んでいます。':'기사를 불러오는 중입니다.',
      '同期状況':'동기화 상태','確認中':'확인 중','正常':'정상','要確認':'확인 필요','最終同期実行':'마지막 동기화 실행','データ変更日時':'데이터 변경 시간','実行頻度':'실행 주기','実行方法':'실행 방법','手動実行先 ↗':'수동 실행 ↗','最新ログ ↗':'최신 로그 ↗','公開ページ →':'공개 페이지 →','管理リンク':'관리 링크','Notion管理 ↗':'Notion 관리 ↗',
      '公式情報を見る':'공식 정보 보기','すべて見る →':'전체 보기 →','初めて来た方へ':'처음 방문하셨나요?','まず見るページ':'먼저 볼 페이지','RESCENEを知る':'RESCENE 알아보기','5人を知る':'다섯 멤버 알아보기','音楽を聴く':'음악 듣기','一緒に応援する':'함께 응원하기','グループのコンセプトと歩み':'그룹 콘셉트와 여정','アルバム・シングル・MV':'앨범·싱글·MV','ストリーミングと投票の基本':'스트리밍과 투표 기본','最近追加・更新したガイド':'최근 추가·업데이트된 가이드','最新情報まとめ':'최신 정보 모음','最新情報を見る':'최신 정보 보기','公式情報':'공식 정보',
      '曜日':'요일','土':'토','日':'일','月':'월','火':'화','水':'수','木':'목','金':'금','誕生日':'생일','記念日':'기념일','イベント':'이벤트','放送・その他':'방송·기타','お知らせ':'공지','リリース':'발매',
      '記録':'기록','ファンサービスガイド':'팬 서비스 가이드','音楽番組1位獲得記録':'음악방송 1위 기록','Melonチャート記録':'Melon 차트 기록','楽曲別チャート記録':'곡별 차트 기록','今月のスケジュール':'이번 달 스케줄','今日のスケジュール':'오늘의 스케줄','月全体を表示':'월 전체 보기','今日を表示':'오늘 보기','この日のスケジュールはありません。':'이 날짜의 스케줄은 없습니다.','この月に公開されている予定はありません。':'이 달에 공개된 스케줄은 없습니다.','最終更新':'마지막 업데이트','映像を見る ↗':'영상 보기 ↗','関連リンクあり':'관련 링크 있음','詳細を見る':'자세히 보기','Googleカレンダー':'Google 캘린더','Apple・ICS':'Apple·ICS','この予定を共有':'이 스케줄 공유','共有':'공유','URLコピー':'URL 복사','音楽番組スケジュール':'음악방송 스케줄','1週間の出演・投票タイミングをまとめた画像です。最新の予定は公式案内もあわせてご確認ください。':'일주일간의 출연·투표 시간을 정리한 이미지입니다. 최신 일정은 공식 안내도 함께 확인해 주세요.','掲載楽曲数':'수록 곡 수','通算1位回数':'통산 1위 횟수','日間最高順位':'일간 최고 순위','TOP100最高順位':'TOP100 최고 순위','獲得日':'달성일','発売順':'발매 순서','記録トップ':'기록 메인','総獲得数と映像を見る →':'총 1위 횟수와 영상 보기 →','記録のカテゴリーへ戻る →':'기록 카테고리로 돌아가기 →','公式映像をまとめて見る →':'공식 영상 모아보기 →','公開作品':'공개 작품','件':'건','人':'명','曲':'곡','最終更新':'마지막 업데이트','読み込みエラー':'불러오기 오류','再読み込み':'새로고침','時間をおいて再読み込みしてください。':'잠시 후 다시 불러와 주세요.',
      '受賞歴・ノミネート':'수상 이력·노미네이트','メインナビゲーション':'메인 내비게이션','パンくず':'탐색 경로','アンケート':'설문조사',
      '回答数':'응답 수','最新回答':'최근 응답','最終集計':'마지막 집계','結果ランキング':'결과 순위',
      '全曲ランキング':'전체 곡 순위','全曲ランキングを見る':'전체 곡 순위 보기','みんなのコメント':'모두의 댓글','集計について':'집계 안내',
      '平均評価':'평균 평가','推しメンバー':'최애 멤버','もっと見る':'더 보기','閉じる':'닫기',
      'アンケート実施中':'설문조사 진행 중','現在の回答数':'현재 응답 수','回答する':'응답하기','結果を見る':'결과 보기',
      'アンケート結果を見る':'설문 결과 보기','アンケートに回答する':'설문조사에 응답하기','アンケート結果へ戻る':'설문 결과로 돌아가기','現在受付中':'현재 접수 중',
      '受賞':'수상','ノミネート':'노미네이트','集計中':'집계 중','授賞式の記録':'시상식 기록',
      '音楽番組の1位を確認 →':'음악방송 1위 확인 →','Melon記録を見る →':'Melon 기록 보기 →','受賞歴を読み込んでいます。':'수상 이력을 불러오는 중입니다.','公開作品数':'공개 작품 수',
      '最新リリース':'최신 발매','総収録曲数':'총 수록곡 수','カテゴリ別':'카테고리별','時系列':'연대순',
      'カテゴリ':'카테고리','並び順':'정렬','新しい順':'최신순','古い順':'오래된 순',
      '表示方法':'표시 방법','楽曲':'곡','順位':'순위','次の予定':'다음 일정',
      '最新YouTube':'최신 YouTube','おすすめ':'추천','主な記録':'주요 기록','記録を見る':'기록 보기',
      '受賞歴を見る →':'수상 이력 보기 →','動画一覧 →':'동영상 목록 →','一覧へ →':'목록으로 →','ホームへ':'홈으로',
      '掛け声を楽しむために':'응원법을 즐기기 위해','掛け声データを読み込んでいます。':'응원법 데이터를 불러오는 중입니다.','公式Xを開く':'공식 X 열기','メンバーシップ・bubble案内':'멤버십·bubble 안내',
      '公式SNS・音楽配信サービスを見る →':'공식 SNS·음원 서비스 보기 →','ファンベースへの連絡はこちら →':'팬베이스 문의는 여기로 →','お気に入りを読み込んでいます。':'즐겨찾기를 불러오는 중입니다.','保存内容':'저장 내용',
      '韓国チャート':'한국 차트','チャート':'차트','最新順位':'최신 순위','順位推移':'순위 추이',
      '表示期間':'표시 기간','全期間':'전체 기간','楽曲別':'곡별','圏外':'순위권 밖',
      '音源':'음원','音盤':'음반','現在チャートイン中':'현재 차트인 중','最新順位を見る →':'최신 순위 보기 →',
      '1位獲得一覧':'1위 획득 목록','1位獲得記録を見る →':'1위 기록 보기 →','音楽番組1位の概要':'음악방송 1위 개요','RESCENEの音楽番組1位獲得記録':'RESCENE의 음악방송 1위 기록',
      'RESCENEの韓国チャート最新順位':'RESCENE의 한국 차트 최신 순위','RESCENEのMelonチャート記録':'RESCENE의 Melon 차트 기록','サイト更新履歴':'사이트 업데이트 이력','更新履歴を読み込んでいます。':'업데이트 이력을 불러오는 중입니다.',
      'ニュースタイトルを検索':'뉴스 제목 검색','公開ニュースを読み込んでいます。':'공개 뉴스를 불러오는 중입니다.','MV一覧を読み込んでいます。':'MV 목록을 불러오는 중입니다.','動画データを読み込んでいます。':'동영상 데이터를 불러오는 중입니다.',
      'メンバーデータを読み込んでいます。':'멤버 데이터를 불러오는 중입니다.','投票ガイドを読み込んでいます。':'투표 가이드를 불러오는 중입니다.','ストリーミングガイドを読み込んでいます。':'스트리밍 가이드를 불러오는 중입니다.','最新データを読み込んでいます。':'최신 데이터를 불러오는 중입니다.',
      '検索データを準備しています':'검색 데이터를 준비 중입니다','現在オフラインです':'현재 오프라인입니다','アプリをインストール':'앱 설치','Appleで購読':'Apple에서 구독',
      'Googleで購読':'Google에서 구독','ICSを保存':'ICS 저장','購読用ICS':'구독용 ICS','韓国時間＝日本時間':'한국 시간 = 일본 시간',
      '事前投票':'사전 투표','リアルタイム':'실시간','投票券不要':'투표권 불필요','アカウントを作成':'계정 만들기',
      '投票通貨を集める':'투표 재화 모으기','音楽番組一覧':'음악방송 목록','韓国音楽番組の曜日一覧':'한국 음악방송 요일 목록','投票するときの注意':'투표할 때 주의사항',
      '公式告知を優先':'공식 공지 우선','公式画面を優先':'공식 화면 우선','作品情報・配信リンクを見る ↗':'작품 정보·음원 링크 보기 ↗','1位獲得時の映像を見る ↗':'1위 획득 영상 보기 ↗',
      'メンバーのリアクションを見る ↗':'멤버 리액션 보기 ↗','公式情報はRESCENEおよび所属事務所・各主催者の案内もあわせてご確認ください。 ©':'공식 정보는 RESCENE 및 소속사·각 주최 측 안내도 함께 확인해 주세요. ©','アンケート結果は定期的に集計・更新しています。 ©':'설문 결과는 정기적으로 집계·업데이트하고 있습니다. ©','URLが変更されたか、ページが削除された可能性があります。':'URL이 변경되었거나 페이지가 삭제되었을 수 있습니다.',
      '香りと記憶を結ぶ、RESCENEのコンセプトと歩み。':'향기와 기억을 잇는 RESCENE의 콘셉트와 발자취.','5人組ガールズグループ':'5인조 걸그룹','RESCENEと場面を共有するファンダム':'RESCENE과 장면을 공유하는 팬덤','掲載内容の訂正、情報提供、企画・広告に関するご連絡。':'게재 내용 정정, 정보 제공, 기획·광고 관련 문의.',
      '内容によっては返信まで時間をいただく場合があります。':'내용에 따라 답변이 늦어질 수 있습니다.','好きなメンバー、よく見る掛け声、投票ガイドをこの端末に保存します。アカウント登録や外部送信はありません。':'좋아하는 멤버, 자주 보는 응원법, 투표 가이드를 이 기기에 저장합니다. 계정 등록이나 외부 전송은 없습니다.','RESCENEの作品をカテゴリー別・新しい順にまとめています。ニュースページのように、カテゴリーごとに絞り込みできます。':'RESCENE의 작품을 카테고리별·최신순으로 정리했습니다. 뉴스 페이지처럼 카테고리별로 필터링할 수 있습니다.','RESCENEのステージを一緒に楽しむための掛け声ページです。現場に持っていきやすいよう、楽曲ごとの画像をまとめています。':'RESCENE의 무대를 함께 즐기기 위한 응원법 페이지입니다. 현장에서 보기 쉽도록 곡별 이미지를 모았습니다.',
      'RESCENEのデビューからの授賞式での受賞・ノミネートをまとめています。音楽番組1位の記録は別ページでご覧いただけます。':'RESCENE의 데뷔 이후 시상식 수상·노미네이트를 정리했습니다. 음악방송 1위 기록은 별도 페이지에서 볼 수 있습니다.','楽曲とチャートを選択すると推移を表示します。':'곡과 차트를 선택하면 추이를 표시합니다.','公式MV・スペシャル映像を作品別に確認できます。':'공식 MV·스페셜 영상을 작품별로 확인할 수 있습니다.',
    }
  };

  const originalText=new WeakMap();
  const originalAttrs=new WeakMap();
  const cache=loadCache();
  let currentLanguage=normalizeLanguage(readStorage(STORAGE_KEY)||'jp');
  let translator=null;
  let translatorTarget='';
  let applying=false;
  let runToken=0;
  let cacheSaveTimer=0;
  let observer=null;
  let mutationTimer=0;

  function normalizeLanguage(value){return Object.hasOwn(LANGUAGES,value)?value:'jp'}
  function readStorage(key){try{return localStorage.getItem(key)}catch{return null}}
  function writeStorage(key,value){try{localStorage.setItem(key,value)}catch{}}
  function loadCache(){
    try{const value=JSON.parse(localStorage.getItem(CACHE_KEY)||'{}');return value&&typeof value==='object'?value:{}}
    catch{return {}}
  }
  function saveCacheSoon(){
    clearTimeout(cacheSaveTimer);
    cacheSaveTimer=setTimeout(()=>{
      try{
        const entries=Object.entries(cache);
        if(entries.length>1200){entries.sort((a,b)=>(b[1]?.used||0)-(a[1]?.used||0));for(const [key] of entries.slice(1000))delete cache[key]}
        localStorage.setItem(CACHE_KEY,JSON.stringify(cache));
      }catch{}
    },300);
  }
  function hasJapanese(value){return JAPANESE_RE.test(String(value||''))}
  function isSkipped(node){
    const element=node?.nodeType===Node.ELEMENT_NODE?node:node?.parentElement;
    return !element||Boolean(element.closest(SKIP_SELECTOR));
  }
  function catalogTranslation(value,target){
    const catalog=window.RESCENE_LANGUAGE_CATALOG||{};
    return catalog[target]?.[value]||'';
  }
  function exactTranslation(value,target){return catalogTranslation(value,target)||translations[target]?.[value]||''}
  function explicitElementTranslation(element,target){
    if(!element)return '';
    return target==='ko'?(element.dataset?.i18nKo||''):(target==='en'?(element.dataset?.i18nEn||''):'');
  }
  function cacheKey(value,target){return `${target}\u0000${value}`}
  function getCached(value,target){
    const hit=cache[cacheKey(value,target)];
    if(hit?.text){hit.used=Date.now();return hit.text}
    return '';
  }
  function setCached(value,target,text){cache[cacheKey(value,target)]={text,used:Date.now()};saveCacheSoon()}
  function splitWhitespace(value){
    const match=String(value).match(/^(\s*)([\s\S]*?)(\s*)$/);
    return {prefix:match?.[1]||'',body:match?.[2]||'',suffix:match?.[3]||''};
  }
  function translatedPattern(value,target){
    const text=String(value||'').trim();
    let match=text.match(/^(\d{4})年\s*(\d{1,2})月$/);
    if(match)return target==='ko'?`${match[1]}년 ${match[2]}월`:`${match[1]} ${new Intl.DateTimeFormat('en',{month:'long'}).format(new Date(2000,Number(match[2])-1,1))}`;
    match=text.match(/^(\d{1,2})月(\d{1,2})日のスケジュール$/);
    if(match)return target==='ko'?`${match[1]}월 ${match[2]}일 스케줄`:`Schedule for ${match[1]}/${match[2]}`;
    match=text.match(/^(\d{4})年(\d{1,2})月のスケジュール$/);
    if(match)return target==='ko'?`${match[1]}년 ${match[2]}월 스케줄`:`Schedule for ${match[1]}/${match[2]}`;
    match=text.match(/^([\d,]+)票\s*·\s*選択率\s*([\d.]+%)$/);
    if(match)return target==='ko'?`${match[1]}표 · 선택률 ${match[2]}`:`${match[1]} votes · ${match[2]} selected`;
    match=text.match(/^([\d,]+)票(?:\s*·\s*([\d.]+%))?$/);
    if(match)return target==='ko'?`${match[1]}표${match[2]?` · ${match[2]}`:''}`:`${match[1]} votes${match[2]?` · ${match[2]}`:''}`;
    match=text.match(/^もっと見る（あと([\d,]+)件）$/);
    if(match)return target==='ko'?`더 보기 (남은 ${match[1]}개)`:`Show More (${match[1]} left)`;
    match=text.match(/^さらに([\d,]+)件表示$/);
    if(match)return target==='ko'?`${match[1]}개 더 보기`:`Show ${match[1]} more`;
    match=text.match(/^([\d,]+)分ごとに自動集計$/);
    if(match)return target==='ko'?`${match[1]}분마다 자동 집계`:`Auto-counted every ${match[1]} min`;
    match=text.match(/^([\d,]+)件の回答$/);
    if(match)return target==='ko'?`응답 ${match[1]}개`:`${match[1]} responses`;
    match=text.match(/^第(\d+)回\s*RESCENE好きな曲アンケート$/);
    if(match)return target==='ko'?`제${match[1]}회 RESCENE 좋아하는 곡 설문조사`:`RESCENE Favorite Song Survey #${match[1]}`;
    match=text.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日$/);
    if(match)return target==='ko'?`${match[1]}년 ${match[2]}월 ${match[3]}일`:`${match[1]}/${match[2]}/${match[3]}`;
    match=text.match(/^直近([\d,]+)件$/);
    if(match)return target==='ko'?`최근 ${match[1]}개`:`Latest ${match[1]}`;
    match=text.match(/^([\d,]+)時間ごと(?:（([\d:]+)）)?$/);
    if(match)return target==='ko'?`${match[1]}시간마다${match[2]?` (${match[2]})`:''}`:`Every ${match[1]} hours${match[2]?` (${match[2]})`:''}`;
    match=text.match(/^最終更新[：:]\s*(.+)$/);
    if(match)return target==='ko'?`마지막 업데이트: ${match[1]}`:`Last Updated: ${match[1]}`;
    return '';
  }
  function translatedStatic(value,target){
    const patterned=translatedPattern(value,target);
    if(patterned)return patterned;
    const direct=exactTranslation(value,target);
    if(direct)return direct;
    const arrows=value.match(/\s*[↗→↓↑]+$/)?.[0]||'';
    if(arrows){const base=value.slice(0,-arrows.length).trimEnd();const mapped=exactTranslation(base,target);if(mapped)return `${mapped}${arrows}`}
    return '';
  }
  async function createTranslator(target,token,userActivated){
    if(target==='ja')return null;
    if(translator&&translatorTarget===target)return translator;
    translator=null;translatorTarget='';
    if(!('Translator' in self))return null;
    try{
      const availability=await self.Translator.availability({sourceLanguage:'ja',targetLanguage:target});
      if(token!==runToken||availability==='unavailable')return null;
      setLanguageStatus(availability==='downloadable'?(target==='ko'?'한국어 언어 팩 준비 중':'Preparing English language pack'):'');
      const created=await self.Translator.create({
        sourceLanguage:'ja',targetLanguage:target,
        monitor(m){m.addEventListener('downloadprogress',event=>{if(token===runToken)setLanguageStatus(`${LANGUAGES[currentLanguage].label} ${Math.round((event.loaded||0)*100)}%`)})},
      });
      if(token!==runToken){created?.destroy?.();return null}
      translator=created;translatorTarget=target;setLanguageStatus('');return created;
    }catch(error){
      console.info('Translator API is unavailable for this session.',error);
      if(userActivated)setLanguageStatus(target==='ko'?'공통 메뉴를 번역했습니다':'Common interface translated');
      return null;
    }
  }
  async function translateValue(value,target,engine){
    if(!hasJapanese(value))return value;
    const manual=translatedStatic(value,target);
    if(manual)return manual;
    const cached=getCached(value,target);
    if(cached)return cached;
    if(!engine)return value;
    try{
      const result=await engine.translate(value);
      if(result&&result!==value)setCached(value,target,result);
      return result||value;
    }catch{return value}
  }
  function collectTextNodes(root=document.body){
    const nodes=[];
    if(!root)return nodes;
    if(root.nodeType===Node.TEXT_NODE){if((hasJapanese(root.nodeValue)||explicitElementTranslation(root.parentElement,'ko')||explicitElementTranslation(root.parentElement,'en'))&&!isSkipped(root))nodes.push(root);return nodes}
    if(root.nodeType!==Node.ELEMENT_NODE&&root.nodeType!==Node.DOCUMENT_NODE&&root.nodeType!==Node.DOCUMENT_FRAGMENT_NODE)return nodes;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
      if(!node.nodeValue?.trim()||isSkipped(node))return NodeFilter.FILTER_REJECT;
      if(!hasJapanese(node.nodeValue)&&!explicitElementTranslation(node.parentElement,'ko')&&!explicitElementTranslation(node.parentElement,'en'))return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }});
    let node;while((node=walker.nextNode()))nodes.push(node);
    return nodes;
  }
  function collectAttributeElements(root=document.body){
    const elements=[];
    if(!root)return elements;
    if(root.nodeType===Node.ELEMENT_NODE)elements.push(root);
    root.querySelectorAll?.('*').forEach(element=>elements.push(element));
    return elements.filter(element=>!isSkipped(element)&&ATTRS.some(attr=>hasJapanese(element.getAttribute(attr)||'')));
  }
  function rememberText(node){if(!originalText.has(node))originalText.set(node,node.nodeValue)}
  function rememberAttrs(element){
    if(originalAttrs.has(element))return;
    const saved={};ATTRS.forEach(attr=>{if(element.hasAttribute(attr))saved[attr]=element.getAttribute(attr)});originalAttrs.set(element,saved);
  }
  function restoreSubtree(root=document.body){
    applying=true;
    collectAllTextNodes(root).forEach(node=>{if(originalText.has(node))node.nodeValue=originalText.get(node)});
    collectAllElements(root).forEach(element=>{const attrs=originalAttrs.get(element);if(attrs)Object.entries(attrs).forEach(([name,value])=>element.setAttribute(name,value))});
    if(document.documentElement.dataset.originalTitle)document.title=document.documentElement.dataset.originalTitle;
    applying=false;
  }
  function collectAllTextNodes(root){
    const nodes=[];if(!root)return nodes;
    if(root.nodeType===Node.TEXT_NODE)return [root];
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while((node=walker.nextNode()))nodes.push(node);return nodes;
  }
  function collectAllElements(root){
    const items=[];if(root?.nodeType===Node.ELEMENT_NODE)items.push(root);root?.querySelectorAll?.('*').forEach(el=>items.push(el));return items;
  }
  async function translateSubtree(root,language,engine,token){
    if(language==='jp')return;
    const target=LANGUAGES[language].target;
    const nodes=collectTextNodes(root);
    const attrs=collectAttributeElements(root);
    let complete=0,total=nodes.length+attrs.reduce((sum,el)=>sum+ATTRS.filter(attr=>hasJapanese(el.getAttribute(attr)||'')).length,0);
    applying=true;
    for(const node of nodes){
      if(token!==runToken)break;
      rememberText(node);
      const original=originalText.get(node);
      const {prefix,body,suffix}=splitWhitespace(original);
      const explicit=explicitElementTranslation(node.parentElement,target);
      node.nodeValue=prefix+(explicit||await translateValue(body,target,engine))+suffix;
      complete++;if(total>20&&complete%12===0)setLanguageStatus(`${LANGUAGES[language].label} ${Math.round(complete/total*100)}%`);
    }
    for(const element of attrs){
      if(token!==runToken)break;
      rememberAttrs(element);
      const originals=originalAttrs.get(element);
      for(const attr of ATTRS){
        const original=originals?.[attr];
        if(!hasJapanese(original))continue;
        element.setAttribute(attr,await translateValue(original,target,engine));
        complete++;
      }
    }
    applying=false;
  }
  async function applyLanguage(language,{userActivated=false,root=document.body}={}){
    language=normalizeLanguage(language);
    const token=++runToken;
    currentLanguage=language;
    writeStorage(STORAGE_KEY,language);
    document.documentElement.lang=LANGUAGES[language].html;
    document.documentElement.dataset.language=language;
    updateLanguageControls();
    if(!document.documentElement.dataset.originalTitle)document.documentElement.dataset.originalTitle=document.title;
    restoreSubtree(document.body);
    if(language==='jp'){setLanguageStatus('');return}
    const target=LANGUAGES[language].target;
    const manualTitle=translatedStatic(document.documentElement.dataset.originalTitle,target);
    const engine=await createTranslator(target,token,userActivated);
    if(token!==runToken)return;
    document.title=manualTitle||await translateValue(document.documentElement.dataset.originalTitle,target,engine);
    await translateSubtree(root,language,engine,token);
    if(token===runToken){
      setLanguageStatus(engine?'':(language==='kr'?'페이지 전체를 번역했습니다':'Full page translated'));
      document.dispatchEvent(new CustomEvent('rescene:language-changed',{detail:{language,target}}));
    }
  }
  function setLanguageStatus(value){
    document.querySelectorAll('[data-language-status]').forEach(element=>{element.textContent=value;element.hidden=!value});
  }
  function updateLanguageControls(){
    document.querySelectorAll('[data-language-option]').forEach(button=>{
      const active=button.dataset.languageOption===currentLanguage;
      button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));
    });
    document.querySelectorAll('[data-language-current]').forEach(element=>element.textContent=LANGUAGES[currentLanguage].label);
  }
  function languageButtons(){return Object.entries(LANGUAGES).map(([key,item])=>`<button type="button" data-language-option="${key}" aria-pressed="${key===currentLanguage}">${item.label}</button>`).join('')}
  function injectStyles(){
    if(document.getElementById('rescene-language-style'))return;
    const style=document.createElement('style');style.id='rescene-language-style';style.textContent=`
      .language-nav{position:relative;display:flex;align-items:center}.language-nav-toggle{min-width:42px;height:40px;padding:0 10px;border:1px solid var(--border);background:var(--soft-bg);color:var(--text);border-radius:999px;font-size:.7rem;font-weight:900;letter-spacing:.04em;cursor:pointer}.language-nav-toggle:hover{color:var(--pink);border-color:rgba(255,111,174,.5)}.language-popover{position:absolute;right:0;top:calc(100% + 10px);z-index:1100;display:none;min-width:184px;padding:12px;background:var(--card);border:1px solid var(--border);border-radius:15px;box-shadow:var(--shadow)}.language-popover.is-open{display:block}.language-title{display:block;margin-bottom:8px;color:var(--muted);font-size:.62rem;font-weight:900;letter-spacing:.13em}.language-options{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.language-options button{min-height:34px;border:1px solid var(--border);border-radius:10px;background:var(--soft-bg);color:var(--muted);font-size:.68rem;font-weight:900;cursor:pointer}.language-options button:hover,.language-options button.is-active{color:#fff;background:linear-gradient(135deg,var(--pink),var(--purple));border-color:transparent}.language-status{display:block;margin-top:8px;color:var(--muted);font-size:.58rem;line-height:1.35}.language-mobile-block{margin:14px 0 0;padding:16px 0 0;border-top:1px solid var(--border)}.language-mobile-block .language-options button{min-height:38px}.language-mobile-block .language-title{margin-bottom:9px}.language-mobile-block .language-status{margin-top:7px}@media(max-width:1179px){.language-nav{display:none}.nav-links{display:none!important}.hamburger{display:grid!important}.mobile-menu,.menu-backdrop{display:block!important}.language-mobile-block{display:block}}@media(min-width:1180px){.language-mobile-block{display:none}}html.light-mode .language-options button.is-active{color:#fff}
    `;document.head.appendChild(style);
  }
  function injectControls(){
    injectStyles();
    const navActions=document.querySelector('.nav-actions');
    if(navActions&&!navActions.querySelector('.language-nav')){
      const holder=document.createElement('div');holder.className='language-nav';holder.innerHTML=`<button class="language-nav-toggle" type="button" aria-label="Language" aria-haspopup="true" aria-expanded="false"><span data-language-current>${LANGUAGES[currentLanguage].label}</span></button><div class="language-popover"><span class="language-title">LANGUAGE</span><div class="language-options">${languageButtons()}</div><small class="language-status" data-language-status hidden></small></div>`;
      const hamburger=navActions.querySelector('.hamburger');navActions.insertBefore(holder,hamburger||null);
      const toggle=holder.querySelector('.language-nav-toggle'),popover=holder.querySelector('.language-popover');
      toggle.addEventListener('click',event=>{event.stopPropagation();const open=!popover.classList.contains('is-open');popover.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open))});
      document.addEventListener('click',event=>{if(!holder.contains(event.target)){popover.classList.remove('is-open');toggle.setAttribute('aria-expanded','false')}});
    }
    const menu=document.querySelector('.mobile-menu');
    if(menu&&!menu.querySelector('.language-mobile-block')){
      const block=document.createElement('div');block.className='language-mobile-block';block.innerHTML=`<span class="language-title">LANGUAGE</span><div class="language-options">${languageButtons()}</div><small class="language-status" data-language-status hidden></small>`;menu.appendChild(block);
    }
    document.querySelectorAll('[data-language-option]').forEach(button=>button.addEventListener('click',()=>applyLanguage(button.dataset.languageOption,{userActivated:true})));
    updateLanguageControls();
  }
  function observeDynamicContent(){
    observer?.disconnect();
    observer=new MutationObserver(mutations=>{
      if(applying||currentLanguage==='jp')return;
      const roots=[];
      mutations.forEach(mutation=>{
        mutation.addedNodes.forEach(node=>{if(node.nodeType===Node.ELEMENT_NODE||node.nodeType===Node.TEXT_NODE)roots.push(node)});
        if(mutation.type==='characterData')roots.push(mutation.target);
      });
      if(!roots.length)return;
      clearTimeout(mutationTimer);
      mutationTimer=setTimeout(async()=>{
        const token=runToken;
        const target=LANGUAGES[currentLanguage].target;
        const engine=await createTranslator(target,token,false);
        for(const root of roots){if(token!==runToken)break;await translateSubtree(root,currentLanguage,engine,token)}
        if(token===runToken)setLanguageStatus('');
      },100);
    });
    observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  }
  window.RESCENE_I18N={
    apply:language=>applyLanguage(language,{userActivated:true}),
    current:()=>currentLanguage,
    translate:(value,language=currentLanguage)=>translatedStatic(String(value||''),LANGUAGES[normalizeLanguage(language)].target)||String(value||''),
  };
  function init(){
    injectControls();observeDynamicContent();
    if(currentLanguage!=='jp')applyLanguage(currentLanguage,{userActivated:false});
    ['rescene:content-updated','rescene:content-rendered'].forEach(name=>document.addEventListener(name,()=>{if(currentLanguage!=='jp')applyLanguage(currentLanguage,{userActivated:false})}));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
