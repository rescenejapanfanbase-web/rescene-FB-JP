(()=>{
 'use strict';
 const filterHost=document.getElementById('discographyFilters');
 const contentHost=document.getElementById('discographyContent');
 const statusHost=document.getElementById('discographyStatus');
 let payload=window.RESCENE_DISCOGRAPHY||null;
 let active='all';
 let sortOrder='desc';

 const escapeHtml=(value='')=>String(value).replace(/[&<>'"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
 const safeUrl=(value='')=>{
  const text=String(value||'').trim();
  if(!text)return '';
  if(/^https?:\/\/[^\s<>"']+$/i.test(text))return text;
  return /^(?:\.\/|\.\.\/|\/)?[0-9A-Za-z_./%~-]+(?:\?[0-9A-Za-z_=&%+.,~-]*)?(?:#[0-9A-Za-z_-]+)?$/i.test(text)?text:'';
 };
 const formatDate=value=>String(value||'').slice(0,10).replaceAll('-','.');
 const dateValue=value=>{
  const parsed=Date.parse(String(value||''));
  return Number.isFinite(parsed)?parsed:0;
 };
 const sortedReleases=releases=>[...releases].sort((a,b)=>{
  const delta=dateValue(a.releaseDate)-dateValue(b.releaseDate);
  if(delta!==0)return sortOrder==='asc'?delta:-delta;
  return sortOrder==='asc'
   ? String(a.title||'').localeCompare(String(b.title||''),'ja')
   : String(b.title||'').localeCompare(String(a.title||''),'ja');
 });

 // 韓国チャートデータ（data/korean-charts-data.js）から楽曲ごとの最高順位を引く。
 // タイトル・別名義を正規化して突合し、一致しない楽曲には表示しない。
 const normalizeSongTitle=value=>String(value||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,'');
 const chartPeakByTitle=(()=>{
  const data=window.RESCENE_KOREAN_CHARTS;
  const map=new Map();
  if(!data||!Array.isArray(data.songs)||!Array.isArray(data.entries))return map;
  const bestBySong=new Map();
  data.entries.forEach(entry=>{
   const rank=Number(entry?.peakRank);
   if(!entry?.songId||!Number.isFinite(rank)||rank<=0)return;
   const current=bestBySong.get(entry.songId);
   if(!current||rank<current.rank)bestBySong.set(entry.songId,{rank,chartName:entry.chartName||''});
  });
  data.songs.forEach(song=>{
   const best=bestBySong.get(song?.id);
   if(!best)return;
   [song.title,...(Array.isArray(song.aliases)?song.aliases:[])].forEach(name=>{
    const key=normalizeSongTitle(name);
    if(key&&!map.has(key))map.set(key,{rank:best.rank,chartName:best.chartName,songTitle:song.title||name});
   });
  });
  return map;
 })();
 const titleTrackPeak=release=>{
  const tracks=Array.isArray(release.tracks)?release.tracks:[];
  for(const track of tracks){
   const hit=chartPeakByTitle.get(normalizeSongTitle(track?.title));
   if(hit)return hit;
  }
  return null;
 };
 const formatSyncTime=value=>{
  if(!value)return '未取得';
  const date=new Date(value);
  if(!Number.isFinite(date.getTime()))return '未取得';
  return new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(date);
 };
 const renderOverview=()=>{
  const releases=Array.isArray(payload.releases)?payload.releases:[];
  const totalHost=document.getElementById('discographyTotalReleases');
  if(!totalHost)return;
  totalHost.textContent=String(releases.length);
  const latest=releases.reduce((best,item)=>!best||dateValue(item.releaseDate)>dateValue(best.releaseDate)?item:best,null);
  const latestHost=document.getElementById('discographyLatestRelease');
  const latestDateHost=document.getElementById('discographyLatestDate');
  if(latestHost)latestHost.textContent=latest?(latest.title||'タイトル未設定'):'—';
  if(latestDateHost)latestDateHost.textContent=latest?`${formatDate(latest.releaseDate)} リリース`:'最新リリース';
  const tracksHost=document.getElementById('discographyTotalTracks');
  if(tracksHost)tracksHost.textContent=String(releases.reduce((sum,item)=>sum+(Array.isArray(item.tracks)?item.tracks.length:0),0));
  const syncHost=document.getElementById('discographyLastSync');
  if(syncHost)syncHost.textContent=formatSyncTime(payload.generatedAt);
 };

 const releaseCard=release=>{
  const cover=safeUrl(release.cover);
  const coverHtml=cover?`<div class="release-cover"><img src="${escapeHtml(cover)}" alt="${escapeHtml(release.title)} ジャケット" loading="lazy"></div>`:'';
  const tracks=(Array.isArray(release.tracks)?release.tracks:[]).map((track,index)=>{
   const video=safeUrl(track.video);
   const action=video?`<a aria-label="${escapeHtml(track.title)} YouTube" class="track-video" href="${escapeHtml(video)}" rel="noopener noreferrer" target="_blank">▶</a>`:(track.note?`<span class="track-note">${escapeHtml(track.note)}</span>`:'');
   return `<li><span class="track-no">${escapeHtml(track.no||String(index+1).padStart(2,'0'))}</span><span class="track-title">${escapeHtml(track.title||'曲名未設定')}</span>${action}</li>`;
  }).join('');
  const actions=[];
  const apple=safeUrl(release.appleMusic); const spotify=safeUrl(release.spotify);
  if(apple)actions.push(`<a class="release-link" href="${escapeHtml(apple)}" rel="noopener noreferrer" target="_blank"><img alt="" src="assets/platform-icons/apple-music.png">Apple Music ↗</a>`);
  if(spotify)actions.push(`<a class="release-link" href="${escapeHtml(spotify)}" rel="noopener noreferrer" target="_blank"><img alt="" src="assets/platform-icons/spotify.png">Spotify ↗</a>`);
  const trackList=Array.isArray(release.tracks)?release.tracks:[];
  const hasMv=trackList.some(track=>safeUrl(track.video));
  const peak=titleTrackPeak(release);
  const editions=Array.isArray(release.editions)?release.editions.filter(item=>item&&(item.format||item.version||item.catalogNo)):[];
  const stats=[`<div class="release-stat"><span>収録曲数</span><strong>${trackList.length}曲</strong></div>`];
  if(peak)stats.push(`<div class="release-stat"><span>タイトル曲「${escapeHtml(peak.songTitle)}」韓国チャート最高</span><strong>${peak.rank}位${peak.chartName?`・${escapeHtml(peak.chartName)}`:''}</strong></div>`);
  if(editions.length)stats.push(`<div class="release-stat"><span>形態・バージョン</span><strong>${editions.length}種</strong></div>`);
  const statsHtml=`<div class="release-stats">${stats.join('')}</div>`;
  const editionsHtml=editions.length?`<div class="release-editions"><span class="release-editions-label">EDITIONS</span><ul>${editions.map(item=>`<li><span class="edition-format">${escapeHtml(item.format||'')}</span><span class="edition-version">${escapeHtml(item.version||'')}</span>${item.catalogNo?`<span class="edition-catalog">${escapeHtml(item.catalogNo)}</span>`:''}</li>`).join('')}</ul></div>`:'';
  const includedHtml=release.includedIn?`<p class="release-included">収録アルバム：${release.includedInAnchor?`<a href="#${escapeHtml(release.includedInAnchor)}">${escapeHtml(release.includedIn)}</a>`:escapeHtml(release.includedIn)}</p>`:'';
  return `<article class="card release-card${cover?' has-cover':''}" id="${escapeHtml(release.anchor||`release-${release.slug||'item'}`)}">${coverHtml}<div class="release-card-body"><div class="release-mark">${escapeHtml(release.mark||'RS')}</div><div class="release-meta"><span class="badge">${escapeHtml(release.badge||release.categoryName||'RELEASE')}</span>${hasMv?'<span class="badge badge-mv">MV</span>':''}<time datetime="${escapeHtml(release.releaseDate||'')}">${escapeHtml(formatDate(release.releaseDate))}</time></div><span class="release-type">${escapeHtml(release.type||release.categoryName||'RELEASE')}</span><div class="release-headline"><div><h2>${escapeHtml(release.title||'タイトル未設定')}</h2></div></div>${release.description?`<p class="release-desc">${escapeHtml(release.description)}</p>`:''}${statsHtml}${tracks?`<ul class="track-list">${tracks}</ul>`:''}${editionsHtml}${includedHtml}${actions.length?`<div class="release-actions">${actions.join('')}</div>`:''}</div></article>`;
 };

 const categorySection=category=>{
  const releases=sortedReleases((payload.releases||[]).filter(item=>item.category===category.key));
  const cards=releases.length?`<div class="release-grid">${releases.map(releaseCard).join('')}</div>`:`<div class="card release-empty"><span class="section-kicker">COMING SOON</span><h3>公開作品はまだありません</h3></div>`;
  return `<section class="discography-category${active==='all'||active===category.key?' is-filtered-in':''}" data-disc-category="${escapeHtml(category.key)}" id="${escapeHtml(category.key==='special'?'special-single':category.key==='mini'?'mini-album':category.key==='full'?'full-album':category.key==='single'?'single-album':category.key==='featuring'?'featuring':'ost')}"${active!=='all'&&active!==category.key?' hidden':''}><div class="category-head"><div><span class="section-kicker">${escapeHtml(category.kicker)}</span><h2>${escapeHtml(category.title)}</h2><p>${escapeHtml(category.description)}</p></div><span class="category-count">${releases.length} RELEASE${releases.length===1?'':'S'}</span></div>${cards}</section>`;
 };

 const renderFilters=()=>{
  const categories=Array.isArray(payload?.categories)?payload.categories:[];
  const categoryButtons=[{key:'all',title:'すべて'},...categories.map(category=>({key:category.key,title:category.title}))].map(item=>`<button aria-pressed="${item.key===active}" class="filter${item.key===active?' active':''}" data-disc-filter="${escapeHtml(item.key)}" type="button">${escapeHtml(item.title)}</button>`).join('');
  const sortButtons=`<span class="discography-sort-separator" aria-hidden="true"></span><span class="discography-sort-label">並び順</span><button aria-pressed="${sortOrder==='desc'}" class="filter${sortOrder==='desc'?' active':''}" data-disc-sort="desc" type="button">新しい順</button><button aria-pressed="${sortOrder==='asc'}" class="filter${sortOrder==='asc'?' active':''}" data-disc-sort="asc" type="button">古い順</button>`;
  filterHost.innerHTML=categoryButtons+sortButtons;
  filterHost.querySelectorAll('[data-disc-filter]').forEach(button=>button.addEventListener('click',()=>{active=button.dataset.discFilter||'all';render();}));
  filterHost.querySelectorAll('[data-disc-sort]').forEach(button=>button.addEventListener('click',()=>{sortOrder=button.dataset.discSort==='asc'?'asc':'desc';render();}));
 };

 const render=()=>{
  if(!payload||!Array.isArray(payload.categories)||!Array.isArray(payload.releases)){
   contentHost.innerHTML='<div class="card release-empty"><span class="section-kicker">LOAD ERROR</span><h3>作品データを読み込めませんでした</h3><p>ページを再読み込みしてください。</p></div>';return;
  }
  renderFilters();
  renderOverview();
  contentHost.innerHTML=payload.categories.map(categorySection).join('');
  statusHost.textContent=`公開作品 ${payload.releases.length}件・${sortOrder==='desc'?'新しい順':'古い順'}・最終同期 ${formatSyncTime(payload.generatedAt)}`;
  requestAnimationFrame(()=>{
   const id=decodeURIComponent(location.hash.slice(1));
   const target=id&&document.getElementById(id);
   if(target){target.classList.add('is-linked-release');target.scrollIntoView({block:'center'});}
  });
 };
 render();
})();
