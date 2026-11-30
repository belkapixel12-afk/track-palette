const labels = {
  album: "Альбом",
  albumArt: "Обложка альбома",
  albumName: "Название альбома",
  cover: "Обложка",
  track: "Трек",
  trackCombined: "Трек",
  user: "Пользователь",
  avatar: "Аватар",
  nickname: "Ник",
  association: "Ассоциация",
  reactions: "Реакции",
};
const defaults = {
  order: ["album", "cover", "track", "user", "association", "reactions"],
  widths: {
    album: 190,
    albumArt: 70,
    albumName: 150,
    cover: 78,
    track: 190,
    trackCombined: 235,
    user: 180,
    avatar: 70,
    nickname: 140,
    association: 230,
    reactions: 180,
  },
  mergeTrack: false,
  mergeUser: true,
  mergeAlbum: true,
  rowHeight: 74,
  tableWidth: 0,
  tableHeight: 0,
  cellStyles: {},
  textColors: {},
  font: "system-ui, sans-serif",
  fontSize: 15,
  foreground: "#f5f5f6",
  background: "#191b22",
  pageBackground: "#101116",
  alpha: 100,
  texture: false,
  toolbarFloating: false,
  toolbarPinMode: "page",
  toolbarPinned: true,
  toolbarFollowScroll: true,
  toolbarLeft: 16,
  toolbarTop: 16,
  toolbarWidth: null,
  toolbarDockWidth: null,
};
let saved = localStorage.getItem("paletteConfig"),
  cfg;
try {
  cfg = saved
    ? { ...structuredClone(defaults), ...JSON.parse(saved) }
    : structuredClone(defaults);
} catch {
  cfg = structuredClone(defaults);
}
if(saved){try{let old=JSON.parse(saved);if(!Object.hasOwn(old,"toolbarPinMode"))cfg.toolbarPinMode=old.toolbarFloating?"free":"page"}catch{}}
if(saved){try{let old=JSON.parse(saved);if(typeof old.toolbarPinned!=='boolean')cfg.toolbarPinned=old.toolbarPinMode!=='free'&&!old.toolbarFloating;if(typeof old.toolbarFollowScroll!=='boolean')cfg.toolbarFollowScroll=old.toolbarPinMode!=='table'}catch{}}
cfg.cellStyles ||= {};
cfg.textColors ||= {};
let selection = new Set(), anchorCell = null, rangeMode = false, selecting = null;
let reviews = {},
  me = null,
  expanded = null,
  current = null,
  draft = null,
  filters = { album: "", track: "", user: "", association: "" };
let reviewOrder='old',reviewDateFrom='',reviewDateTo='';
const filterModel={album:new Set(['album','single']),roles:new Set(['none','artist','developer']),factors:{color:new Set(['yes','no']),comment:new Set(['yes','no']),image:new Set(['yes','no'])},colorMode:'all',color:'#b99afa',selectedColors:new Set(),colorScope:'all'};

const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const icons = {
  reset: '<path d="M3 12a9 9 0 1 0 2.5-6.2"/><path d="M3 3v4h4"/>',
  save: '<path d="M4 3h14l3 3v15H3V3z"/><path d="M7 3v6h9V3M7 21v-8h10v8"/>',
  config:
    '<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="8" cy="7" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="17" r="2"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 17v4h16v-4"/>',
  uploadConfig: '<path d="M12 16V4m-4 4 4-4 4 4M4 17v4h16v-4"/>',
};
Object.entries(icons).forEach(
  ([id, v]) =>
    ($("#" + id).innerHTML =
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
      v +
      "</svg>"),
);
function toast(t) {
  let x = $("#toast");
  x.textContent = t;
  x.style.display = "block";
  clearTimeout(window.tt);
  window.tt = setTimeout(() => (x.style.display = "none"), 4500);
}
// Both fixed routes reach the same database; writes are never retried automatically.
const API_ORIGIN =
  "https://palitra-tracks-preview.webbridge-test-5bdc94c7.workers.dev";
const RELAY = "https://functions.yandexcloud.net/d4esu9nt6obejilu62nb";
const TOKEN_KEY = "trackPaletteSession",
  VERIFIER_KEY = "trackPaletteLoginVerifier",
  PROVIDER_KEY = "trackPaletteLoginProvider";
let route = "direct";
const base64url = (bytes) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
function routeUrl(which, path) {
  return which === "yandex"
    ? RELAY + "?route=" + encodeURIComponent(path)
    : API_ORIGIN + path;
}
async function selectRoute() {
 const probe=async which=>{let r=await fetch(routeUrl(which,'/api/health'),{cache:'no-store',signal:AbortSignal.timeout(8000)});let v=await r.json();if(!r.ok||!v.ok||v.service!=='track-palette')throw Error('Маршрут недоступен');return which};
 try{route=await Promise.any(['direct','yandex'].map(probe));return route}catch{throw Error('Не удалось подключиться к базе. Проверьте интернет и обновите страницу.')}
}
async function api(path,body){
 const token=sessionStorage.getItem(TOKEN_KEY);
 async function run(which){let headers=body?{'Content-Type':'application/json'}:{};if(token){if(which==='yandex')headers['X-Track-Palette-Session']=token;else headers.Authorization='Bearer '+token}let r=await fetch(routeUrl(which,path),{method:body?'POST':'GET',headers,body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(12000)});let v;try{v=await r.json()}catch{throw Error('Сервер временно недоступен')}if(!r.ok){let e=Error(v.error||'Ошибка соединения');e.status=r.status;throw e}return v}
 try{return await run(route)}catch(e){if((body&&path!=='/api/pages/login/start')||(e.status&&e.status<500))throw e;let other=route==='direct'?'yandex':'direct';let result=await run(other);route=other;return result}
}
let loginWindow=null,loginChannel=null;
async function startLogin(provider){
 let verifier=base64url(crypto.getRandomValues(new Uint8Array(32))), nonce=base64url(crypto.getRandomValues(new Uint8Array(32)));
 sessionStorage.setItem(VERIFIER_KEY,verifier);sessionStorage.setItem(PROVIDER_KEY,provider);sessionStorage.setItem('trackPalettePopup',nonce);
 loginWindow=window.open('about:blank','_blank');sessionStorage.removeItem('trackPalettePopup');
 if(!loginWindow){toast('Разрешите открывать новые вкладки для входа и попробуйте снова.');return}
 try{loginWindow.document.title='Вход в Палитру треков';loginWindow.document.body.textContent='Подключаемся к странице входа…'}catch{}
 if(loginChannel)loginChannel.close();
 let handled=false;const receive=async d=>{if(handled||!d||d.type!=='track-palette-login'||d.nonce!==nonce||!/^[A-Za-z0-9_-]{43}$/.test(d.token||''))return;handled=true;sessionStorage.setItem(TOKEN_KEY,d.token);sessionStorage.removeItem(VERIFIER_KEY);sessionStorage.removeItem(PROVIDER_KEY);loginChannel?.close();try{await routeReady;await loadAccount();$('#connectionStatus').textContent='';toast('Вход выполнен')}catch(e){toast(e.message||'Не удалось загрузить профиль')}};
 if('BroadcastChannel' in window){loginChannel=new BroadcastChannel('track-palette-login-'+nonce);loginChannel.onmessage=e=>receive(e.data)}
 const onMessage=e=>{if(e.origin===location.origin&&e.source===loginWindow){receive(e.data);window.removeEventListener('message',onMessage)}};window.addEventListener('message',onMessage);
 try{await routeReady;let challenge=base64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));let v=await api('/api/pages/login/start',{provider,challenge});let u=new URL(v.url);let hosts=provider==='google'?['accounts.google.com']:['oauth.yandex.ru'];if(u.protocol!=='https:'||!hosts.includes(u.hostname))throw Error('Неверный адрес авторизации');loginWindow.location.href=u.href;toast('Завершите вход в открывшейся вкладке')}
 catch(e){try{loginWindow.close()}catch{}loginChannel?.close();window.removeEventListener('message',onMessage);toast(e.message||'Не удалось начать вход')}
}
async function exchangeHandoff(){
 const pending=sessionStorage.getItem('trackPaletteOAuthReturn');sessionStorage.removeItem('trackPaletteOAuthReturn');let code;const verifier=sessionStorage.getItem(VERIFIER_KEY);
 if(pending){let d=JSON.parse(pending);if(d.error)throw Error('Вход отменён или не выполнен');if(!verifier)throw Error('Вход устарел. Попробуйте ещё раз.');let v=await api('/api/pages/login/complete',{provider:sessionStorage.getItem(PROVIDER_KEY),state:d.state,code:d.code,verifier});code=v.ticket}
 else{let h=new URLSearchParams(location.hash.slice(1));code=h.get('handoff');if(!code)return;history.replaceState(null,'',location.pathname+location.search)}
 if(!verifier)throw Error('Вход устарел. Попробуйте ещё раз.');let data=await api('/api/pages/exchange',{code,verifier});if(!data.token)throw Error(data.error||'Не удалось завершить вход');sessionStorage.removeItem(VERIFIER_KEY);sessionStorage.removeItem(PROVIDER_KEY);sessionStorage.setItem(TOKEN_KEY,data.token);
 let nonce=sessionStorage.getItem('trackPalettePopup');if(nonce){sessionStorage.removeItem('trackPalettePopup');let message={type:'track-palette-login',nonce,token:data.token};try{window.opener?.postMessage(message,location.origin)}catch{}if('BroadcastChannel' in window){let channel=new BroadcastChannel('track-palette-login-'+nonce);channel.postMessage(message);setTimeout(()=>channel.close(),1000)}$('#connectionStatus').textContent='Вход выполнен. Эту вкладку можно закрыть.';setTimeout(()=>window.close(),300)}
}

async function refresh() {
  let x = await api("/api/reviews");
  reviews = {};
  for (let r of x.reviews) (reviews[r.track_id] ??= []).push(r);
  render();
}
function activeColumns() {
  let out = [];
  for (let c of cfg.order.filter((x) => labels[x])) {
    if (c === "cover" && cfg.mergeTrack) {
      out.push("trackCombined");
      continue;
    }
    if (c === "track" && cfg.mergeTrack) continue;
    if (c === "user" && !cfg.mergeUser) {
      out.push("avatar", "nickname");
      continue;
    }
    if (c === "album" && !cfg.mergeAlbum) {
      out.push("albumArt", "albumName");
      continue;
    }
    out.push(c);
  }
  return out;
}
function apply() {
  for (let [k, v] of Object.entries({
    "--font": cfg.font,
    "--size": cfg.fontSize + "px",
    "--text": cfg.foreground,
    "--surface": cfg.background,
    "--bg": cfg.pageBackground,
    "--row": cfg.rowHeight + "px",
    "--toolbar-alpha": cfg.alpha / 100,
  }))
    document.documentElement.style.setProperty(k, v);
  for (let x of ["font", "fontSize", "foreground", "background"]) $("#" + x).value = cfg[x];
  $("#alpha").value=cfg.alpha;
  for(let [id,key] of Object.entries({globalFont:'font',globalFontSize:'fontSize',globalForeground:'foreground',globalBackground:'pageBackground',globalSurface:'background'}))$('#'+id).value=cfg[key];
  $('#tableWidth').value=cfg.tableWidth||'';$('#tableHeight').value=cfg.tableHeight||'';
  $('#tableArea').style.width=cfg.tableWidth ? cfg.tableWidth+'px' : '';
  $('#tableWrap').style.maxHeight=cfg.tableHeight ? cfg.tableHeight+'px' : '';
  $("#alphaVal").textContent = cfg.alpha + "%";
  $("#toolbar").classList.toggle("texture", cfg.texture);
  for (let x of ["mergeTrack", "mergeUser", "mergeAlbum"])
    $("#" + x).checked = cfg[x];
  $("#rowHeight").value = cfg.rowHeight;
  render();
}
function cover(t, small = false) {
  return `<img class="cover ${small ? "small" : ""}" src="${esc(t.cover || t.fallback)}" data-fallback="${esc(t.fallback)}" alt="Обложка ${esc(t.name)}">`;
}
function avatar(r) {
  return r.avatar_url
    ? `<img class="avatar ${r.avatar_shape === "square" ? "square" : ""}" src="${esc(r.avatar_url)}" alt="" referrerpolicy="no-referrer">`
    : `<span class="avatar ${r.avatar_shape === "square" ? "square" : ""}">${esc((r.display_name || "?")[0].toUpperCase())}</span>`;
}
function cell(c, t, r, i) {
  let album = t.album ? esc(t.album) : "Не указан",
    type = t.single ? "Сингл" : t.album ? "Релиз" : "";
  switch (c) {
    case "album":
      return `${t.album ? cover(t, true) : ""}<span class="text album-title">${album}<br><span class="smallnote">${type}</span></span>`;
    case "albumArt":
      return t.album ? cover(t, true) : "—";
    case "albumName":
      return `<span class="text">${album}</span>`;
    case "cover":
      return cover(t);
    case "track":
      return `<span class="text trackname">${esc(t.name)}</span>`;
    case "trackCombined":
      return `${cover(t)}<span class="text trackname">${esc(t.name)}</span>`;
    case "user":
      return r
        ? `<button class="profile-link" data-profile="${esc(r.id)}" aria-label="Профиль ${esc(r.display_name)}">${avatar(r)}</button><button class="profile-link text" data-profile="${esc(r.id)}">${esc(r.display_name)}</button>`
        : '<span class="emptycell">Нет отзывов</span>';
    case "avatar":
      return r
        ? `<button class="profile-link" data-profile="${esc(r.id)}">${avatar(r)}</button>`
        : "—";
    case "nickname":
      return r
        ? `<button class="profile-link" data-profile="${esc(r.id)}">${esc(r.display_name)}</button>`
        : "—";
    case "association":
      return r
        ? `<span class="swatch" style="background:${esc(r.color)}"></span>${r.image_data ? `<img class="association-img" src="${esc(r.image_data)}" alt="Картинка ассоциации">` : ""}<span class="comment" style="${r.font_family ? `font-family:${esc(r.font_family)};font-size:${Number(r.font_size) || 15}px` : ``}">${esc(r.comment || "Без комментария")}</span>`
        : '<span class="emptycell">Ещё нет ассоциаций</span>';
    case "reactions":
      return r
        ? `<button class="react ${r.liked ? "on" : ""}" data-react="like" data-id="${esc(r.id)}" aria-label="Нравится">♥ ${r.likes}</button><button class="react star ${r.favorited ? "on" : ""}" data-react="favorite" data-id="${esc(r.id)}" aria-label="В избранное">★ ${r.favorites}</button>`
        : `<span class="expand">${expanded === i ? "Свернуть" : "Добавить отзыв"} ${expanded === i ? "↑" : "↓"}</span>`;
  }
}
function colorInfo(hex){let m=/^#([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex||'');if(!m)return null;let [r,g,b]=m.slice(1).map(x=>parseInt(x,16)/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,h=0;if(d){h=max===r?((g-b)/d)%6:max===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360}let sat=max?d/max:0;let name=max<.16?'Чёрный':sat<.12?(max>.86?'Белый':'Серый'):h<15||h>=345?'Красный':h<40?'Оранжевый':h<67?'Жёлтый':h<165?'Зелёный':h<200?'Бирюзовый':h<255?'Синий':h<290?'Фиолетовый':h<345?'Розовый':'Красный';return {h,sat,value:max,name}}
function isShade(hex,reference){let a=colorInfo(hex),b=colorInfo(reference);if(!a||!b)return false;if(a.sat<.18||b.sat<.18)return a.sat<.18&&b.sat<.18&&Math.abs(a.value-b.value)<.3;return Math.min(Math.abs(a.h-b.h),360-Math.abs(a.h-b.h))<=20&&Math.abs(a.sat-b.sat)<=.55&&Math.abs(a.value-b.value)<=.55}
function matchExtraFilters(track,i,rs){let f=filterModel;if(f.album.size!==2){let type=track.album?(track.single?'single':'album'):'none';if(!f.album.has(type))return false}if(f.roles.size!==3){if(!((!rs.length&&f.roles.has('none'))||(f.roles.has('artist')&&rs.some(r=>r.role==='artist'))||(f.roles.has('developer')&&rs.some(r=>r.role==='developer'))))return false}
 let factorActive=Object.values(f.factors).some(v=>v.size!==2),colorActive=f.colorMode!=='all';if(!factorActive&&!colorActive)return true;let candidates=rs.length?rs:[{color:'',comment:'',image_data:null}];return candidates.some(r=>{for(let [key,val] of Object.entries({color:!!r.color,comment:!!r.comment?.trim(),image:!!r.image_data}))if(!f.factors[key].has(val?'yes':'no'))return false;let hex=(r.color||'').toLowerCase();if(f.colorMode==='exact'&&hex!==f.color.toLowerCase())return false;if(f.colorMode==='shade'&&!isShade(hex,f.color))return false;if(f.colorMode==='listed'&&!f.selectedColors.has(hex))return false;return true})}
function filteredReviews(i){let rs=(reviews[i]||[]).slice();if(reviewDateFrom||reviewDateTo){let from=reviewDateFrom?new Date(reviewDateFrom+'T00:00:00').getTime():-Infinity,to=reviewDateTo?new Date(reviewDateTo+'T00:00:00').getTime():Infinity;if(Number.isFinite(to)){let d=new Date(to);d.setDate(d.getDate()+1);to=d.getTime()}rs=rs.filter(r=>Number.isFinite(Number(r.created_at))&&Number(r.created_at)>=from&&Number(r.created_at)<to)}rs.sort((a,b)=>{let x=Number(a.created_at),y=Number(b.created_at);if(!Number.isFinite(x)||!Number.isFinite(y))return 0;return reviewOrder==='old'?x-y:y-x});return rs}
function checkHTML(group,value,label,on){return `<label><input type="checkbox" data-group="${group}" value="${value}" ${on?'checked':''}> ${label}</label>`}
function renderFilter(kind){let f=filterModel,p=$('#filterPanel'),h=`<div class="filter-title"><h3>${{album:'Альбом',association:'Ассоциации',reactions:'Рецензии',dates:'Период ассоциаций'}[kind]}</h3><button type="button" class="btn" data-filter-close>Закрыть</button></div>`;
 if(kind==='dates'){h+=`<p class="panel-hint">Период по дате создания; границы включительно, по местному времени.</p><div class="date-fields"><label>С <input id="reviewDateFrom" type="date" value="${esc(reviewDateFrom)}"></label><label>По <input id="reviewDateTo" type="date" value="${esc(reviewDateTo)}"></label></div><div class="date-actions"><button type="button" class="btn" data-date-apply>Применить</button><button type="button" class="btn" data-date-reset>Все даты</button></div>`}
 if(kind==='album'){h+=`<fieldset class="filter-group"><legend>Тип релиза</legend><button type="button" class="btn" data-filter-all="album">Все</button>${checkHTML('album','album','Альбом',f.album.has('album'))}${checkHTML('album','single','Сингл',f.album.has('single'))}</fieldset>`}
 if(kind==='reactions'){h+=`<fieldset class="filter-group"><legend>Наличие рецензий</legend><button type="button" class="btn" data-filter-all="roles">Все</button>${checkHTML('roles','none','Без рецензии',f.roles.has('none'))}${checkHTML('roles','artist','С рецензией автора',f.roles.has('artist'))}${checkHTML('roles','developer','С рецензией разработчика',f.roles.has('developer'))}<p class="filter-note">Категории автора и разработчика доступны после назначения ролей аккаунтам.</p></fieldset>`}
 if(kind==='association'){
  for(let [key,label] of [['color','Цвет'],['comment','Описание'],['image','Картинка']])h+=`<fieldset class="filter-group"><legend>${label}</legend><button type="button" class="btn" data-factor-all="${key}">Все</button>${checkHTML('factor-'+key,'yes','Есть',f.factors[key].has('yes'))}${checkHTML('factor-'+key,'no','Нет',f.factors[key].has('no'))}</fieldset>`;
  h+=`<fieldset class="filter-group"><legend>Фильтр по цвету</legend><div class="filter-inline"><label><input type="radio" name="colorMode" value="all" ${f.colorMode==='all'?'checked':''}> Все</label><label><input type="radio" name="colorMode" value="shade" ${f.colorMode==='shade'?'checked':''}> Оттенки</label><label><input type="radio" name="colorMode" value="exact" ${f.colorMode==='exact'?'checked':''}> Точный цвет</label><label><input type="color" id="colorFilterPicker" value="${esc(f.color)}" aria-label="Цвет для фильтра"></label></div><div class="filter-inline"><span>Список цветов:</span><select id="colorScope" aria-label="Показывать цвета"><option value="all" ${f.colorScope==='all'?'selected':''}>Все треки</option><option value="selected" ${f.colorScope==='selected'?'selected':''}>Выбранный трек</option></select><button type="button" class="btn" data-filter-all="colors">Все цвета</button></div>`;
  let grouped=new Map();for(let [tid,items] of Object.entries(reviews)){if(f.colorScope==='selected'&&(!anchorCell||+tid!==anchorCell.track))continue;for(let r of items){let c=(r.color||'').toLowerCase();if(!colorInfo(c))continue;let g=grouped.get(c)||{count:0,descriptions:0};g.count++;if(r.comment?.trim())g.descriptions++;grouped.set(c,g)}}
  let options=[...grouped].sort((a,b)=>a[0].localeCompare(b[0])).map(([color,g])=>`<label><input type="checkbox" data-exact-color="${color}" ${f.selectedColors.has(color)?'checked':''}><span class="filter-swatch" style="background:${color}"></span><span>${colorInfo(color).name} ${color.toUpperCase()} · ${g.descriptions} описаний, ${g.count} отзывов</span></label>`).join('');h+=`<div class="filter-colors">${options||'<p class="filter-note">'+(f.colorScope==='selected'&&!anchorCell?'Сначала выделите ячейку трека.':'Пока нет цветов.')+'</p>'}</div></fieldset>`;
 }
 p.innerHTML=h;p.dataset.kind=kind;
}
$('#searches').addEventListener('click',e=>{let button=e.target.closest('[data-open-filter]');if(!button)return;let panel=$('#filterPanel'),kind=button.dataset.openFilter;if(!panel.hidden&&panel.dataset.kind===kind){panel.hidden=true;return}renderFilter(kind);panel.hidden=false;preparePanel(panel,button)});
$('#filterPanel').addEventListener('click',e=>{if(e.target.closest('[data-filter-close]')){$('#filterPanel').hidden=true;return}if(e.target.closest('[data-date-apply]')){let from=$('#reviewDateFrom').value,to=$('#reviewDateTo').value;if(from&&to&&from>to){toast('Дата начала должна быть не позже даты окончания');return}reviewDateFrom=from;reviewDateTo=to;render();updateSortButton();$('#filterPanel').hidden=true;return}if(e.target.closest('[data-date-reset]')){reviewDateFrom='';reviewDateTo='';render();updateSortButton();renderFilter('dates');return}let all=e.target.closest('[data-filter-all]')?.dataset.filterAll;if(all){if(all==='album')filterModel.album=new Set(['album','single']);if(all==='roles')filterModel.roles=new Set(['none','artist','developer']);if(all==='colors'){filterModel.colorMode='all';filterModel.selectedColors.clear()}let kind=$('#filterPanel').dataset.kind;render();renderFilter(kind);return}let factor=e.target.closest('[data-factor-all]')?.dataset.factorAll;if(factor){filterModel.factors[factor]=new Set(['yes','no']);render();renderFilter('association')}});
$('#filterPanel').addEventListener('change',e=>{let x=e.target,f=filterModel;if(x.dataset.group){let k=x.dataset.group,target=k.startsWith('factor-')?f.factors[k.slice(7)]:f[k];if(x.checked)target.add(x.value);else target.delete(x.value)}else if(x.name==='colorMode'){f.colorMode=x.value;if(x.value!=='listed')f.selectedColors.clear()}else if(x.id==='colorFilterPicker'){f.color=x.value;if(f.colorMode==='all'||f.colorMode==='listed')f.colorMode='shade'}else if(x.id==='colorScope')f.colorScope=x.value;else if(x.dataset.exactColor){if(x.checked)f.selectedColors.add(x.dataset.exactColor);else f.selectedColors.delete(x.dataset.exactColor);f.colorMode=f.selectedColors.size?'listed':'all'}else return;let kind=$('#filterPanel').dataset.kind;render();renderFilter(kind)});

function render() {
  let cols = activeColumns();
  document.documentElement.style.setProperty(
    "--columns",
    cols.map((c) => (cfg.widths[c] || 150) + "px").join(" "),
  );
  document.documentElement.style.setProperty(
    "--table-width",
    cols.reduce((n, c) => n + (cfg.widths[c] || 150), 0) + "px",
  );
  $("#head").innerHTML = cols
    .map((c) => `<div class="hc" data-column="${c}" title="Нажмите для выделения столбца">${labels[c]}<span class="col-resize" data-resize-column="${c}" title="Потяните для изменения ширины"></span></div>`)
    .join("");
  let key = {
    album: "album",
    albumName: "album",
    track: "track",
    trackCombined: "track",
    user: "user",
    nickname: "user",
    association: "association",
  };
  $("#searches").innerHTML = cols
    .map(
      (c) =>
        `<div class="sc">${key[c] ? `<input data-filter="${key[c]}" aria-label="Поиск: ${labels[c]}" placeholder="Поиск" value="${esc(filters[key[c]])}">` : ""}${["album","albumName","association","reactions"].includes(c) ? `<button class="filter-button" type="button" data-open-filter="${c === "albumName" ? "album" : c}" aria-label="Фильтр: ${labels[c]}" title="Фильтр: ${labels[c]}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l-6 7v6l-4 2v-8z"/></svg></button>` : ""}<span class="col-resize" data-resize-column="${c}" title="Потяните для изменения ширины"></span></div>`,
    )
    .join("");
  let shown = tracks
    .map((t, i) => ({ t, i }))
    .filter(({ t, i }) => {
      let rs = filteredReviews(i);
      return (
        (!(reviewDateFrom||reviewDateTo)||rs.length>0) &&
        matchExtraFilters(t,i,rs) &&
        (!filters.album ||
          (t.album || "")
            .toLowerCase()
            .includes(filters.album.toLowerCase())) &&
        (!filters.track ||
          t.name.toLowerCase().includes(filters.track.toLowerCase())) &&
        (!filters.user ||
          rs.some((r) =>
            r.display_name.toLowerCase().includes(filters.user.toLowerCase()),
          )) &&
        (!filters.association ||
          rs.some((r) =>
            (r.color+" "+(r.comment||"")).toLowerCase().includes(filters.association.toLowerCase()),
          ))
      );
    });
  $("#count").textContent = shown.length + " из " + tracks.length;
  $("#rows").innerHTML =
    shown
      .map(({ t, i }) => {
        let rs = filteredReviews(i);
        let row = (r, j) =>
          `<div class="grid track-row ${expanded === i ? "open" : ""}" ${j === 0 ? `data-row="${i}" role="button" tabindex="0" aria-expanded="${expanded === i}"` : ""}>${cols.map((c) => `<span class="cell" data-cell="${i}:${c}${r ? ":"+esc(r.id) : ""}" data-char-key="${i}:${c}${r ? ":"+esc(r.id) : ""}" data-review="${r ? esc(r.id) : ""}" data-track="${i}" data-col="${c}" tabindex="0">${cell(c, t, r, i)}<span class="col-resize" data-resize-column="${c}" title="Потяните для изменения ширины"></span></span>`).join("")}</div>`;
        return (
          (draft && current === i && !rs.length ? "" : row(rs[0] || null, 0)) +
          (expanded === i
            ? rs
                .slice(1)
                .map((r, j) => row(r, j + 1))
                .join("") +
              (draft && current === i
                ? editRow(cols, t, i)
                : `<div class="reviews"><button class="btn" data-add="${i}">＋ ${rs.some((r) => r.is_mine) ? "Изменить свой отзыв" : "Добавить отзыв"}</button><span class="smallnote"> &nbsp; Отзывов: ${rs.length} · ${reviewOrder === "old" ? "сначала старые" : "сначала новые"}</span></div>`)
            : "")
        );
      })
      .join("") ||
    '<div class="empty-reviews" style="padding:25px">Ничего не найдено.</div>';
  applyCellStyles();
  applyCharColors();
  $("#rows")
    .querySelectorAll("img[data-fallback]")
    .forEach(
      (im) =>
        (im.onerror = () => {
          im.onerror = null;
          im.src = im.dataset.fallback;
        }),
    );
}
function editRow(cols, t, i) {
  return `<div class="grid edit-row" data-editor="${i}">${cols.map((c) => `<span class="cell">${c === "association" ? `<div class="inline-edit"><label>Цвет <input id="inlineColor" type="color" value="${esc(draft.color)}" aria-label="Цвет ассоциации"></label><textarea id="inlineComment" maxlength="1000" placeholder="Что напоминает этот трек?" aria-label="Комментарий">${esc(draft.comment)}</textarea><span class="hint">Шрифт и размер задаются сверху.</span><label class="hint">Картинка ассоциации <input id="inlineImage" type="file" accept="image/png,image/jpeg,image/webp"></label>${draft.image ? '<span class="hint">Картинка добавлена <button class="profile-link" data-remove-image>Удалить</button></span>' : ""}</div>` : c === "reactions" ? `<div class="edit-actions"><button class="btn primary" data-save-review>Сохранить</button><button class="btn" data-cancel-review>Отмена</button></div>` : cell(c, t, me, i)}</span>`).join("")}</div>`;
}
function startEdit(i) {
  if (!me) {
    toast("Для отзыва сначала войдите через Google или Яндекс");
    return;
  }
  current = i;
  expanded = i;
  let mine = (reviews[i] || []).find((r) => r.is_mine);
  draft = {
    color: mine?.color || "#b99afa",
    comment: mine?.comment || "",
    image: mine?.image_data || "",
  };
  render();
  $("#inlineComment")?.focus();
}
$("#rows").addEventListener("input", (e) => {
  if (!draft) return;
  if (e.target.id === "inlineColor") draft.color = e.target.value;
  if (e.target.id === "inlineComment") draft.comment = e.target.value;
});
$("#rows").addEventListener("change", async (e) => {
  if (e.target.id !== "inlineImage" || !draft) return;
  try {
    let f = e.target.files[0];
    if (!f) return;
    if (
      f.size > 100 * 1024 ||
      !["image/png", "image/jpeg", "image/webp"].includes(f.type)
    )
      throw Error("Выберите PNG, JPEG или WebP до 100 КБ");
    draft.image = await readFile(f);
    render();
  } catch (err) {
    toast(err.message);
  }
});
function readFile(f) {
  return new Promise((resolve, reject) => {
    let r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(Error("Не удалось прочитать изображение"));
    r.readAsDataURL(f);
  });
}
$("#searches").addEventListener("input", (e) => {
  let key = e.target.dataset.filter;
  if (!key) return;
  let pos = e.target.selectionStart;
  filters[key] = e.target.value;
  render();
  let n = $(`[data-filter="${key}"]`);
  n?.focus();
  n?.setSelectionRange(pos, pos);
});
$("#rows").addEventListener("click", async (e) => {
  let el = e.target;
  if (el.closest("[data-profile]")) {
    let id = el.closest("[data-profile]").dataset.profile,
      r = Object.values(reviews)
        .flat()
        .find((x) => x.id === id);
    if (r) {
      $("#profileContent").innerHTML =
        `<div class="profile-card">${avatar(r)}<strong>${esc(r.display_name)}</strong></div><p class="profile-bio">${esc(r.description || "Описание не добавлено.")}</p>`;
      $("#viewProfile").showModal();
    }
    return;
  }
  if (el.closest("[data-remove-image]")) {
    draft.image = "";
    render();
    return;
  }
  if (el.closest("[data-cancel-review]")) {
    draft = null;
    current = null;
    render();
    return;
  }
  if (el.closest("[data-save-review]")) {
    let button = el.closest("[data-save-review]");
    button.disabled = true;
    try {
      await api("/api/reviews", {
        track: current,
        color: draft.color,
        comment: draft.comment,
        image: draft.image,
        font: cfg.font,
        fontSize: Math.max(12, Math.min(22, Number(cfg.fontSize) || 15)),
      });
      draft = null;
      current = null;
      await refresh();
      toast("Отзыв сохранён");
    } catch (err) {
      button.disabled = false;
      toast(err.message);
    }
    return;
  }
  let react = el.closest("[data-react]");
  if (react) {
    try {
      await api("/api/reaction", {
        review: react.dataset.id,
        kind: react.dataset.react,
      });
      await refresh();
    } catch (err) {
      toast(err.message);
    }
    return;
  }
  let add = el.closest("[data-add]");
  if (add) {
    startEdit(+add.dataset.add);
    return;
  }

});
function toggleRow(n){if(draft&&current!==n){toast('Сначала сохраните отзыв или отмените редактирование');return}expanded=expanded===n?null:n;render()}
let lastTouchRow=null,lastTouchToggle=0;
function rowForExpand(target){if(target.closest('button,input,textarea,select,a,[data-resize-column],.profile-link'))return null;return target.closest('[data-row]')}
$('#rows').addEventListener('dblclick',e=>{if(Date.now()-lastTouchToggle<700)return;let row=rowForExpand(e.target);if(row){e.preventDefault();toggleRow(+row.dataset.row)}});
$('#rows').addEventListener('pointerup',e=>{if(e.pointerType!=='touch')return;let row=rowForExpand(e.target);if(!row)return;let n=+row.dataset.row,now=Date.now();if(lastTouchRow&&lastTouchRow.n===n&&now-lastTouchRow.time<450&&Math.hypot(e.clientX-lastTouchRow.x,e.clientY-lastTouchRow.y)<35){lastTouchToggle=now;lastTouchRow=null;toggleRow(n)}else lastTouchRow={n,time:now,x:e.clientX,y:e.clientY}});
$("#rows").addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-row]")) {
    e.preventDefault();
    e.target.click();
  }
});
async function avatarFile(f) {
  if (
    f.size > 5 * 1024 * 1024 ||
    !["image/png", "image/jpeg", "image/webp"].includes(f.type)
  )
    throw Error("Выберите PNG, JPEG или WebP до 5 МБ");
  let src = await readFile(f),
    im = new Image();
  im.src = src;
  await im.decode();
  let size = 256,
    canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  let c = canvas.getContext("2d");
  let scale = Math.max(size / im.width, size / im.height),
    w = im.width * scale,
    h = im.height * scale;
  c.fillStyle = "#222";
  c.fillRect(0, 0, size, size);
  c.drawImage(im, (size - w) / 2, (size - h) / 2, w, h);
  return canvas.toDataURL("image/jpeg", 0.78);
}
function configList() {
  $("#configList").innerHTML = cfg.order
    .map(
      (c, i) =>
        `<div class="config-row"><strong>${labels[c]}</strong><span class="smallnote">${cfg.widths[c] || 150} px</span><button class="iconbtn" data-move="${i}" data-dir="-1" ${i === 0 ? "disabled" : ""} aria-label="Вверх">↑</button><button class="iconbtn" data-move="${i}" data-dir="1" ${i === cfg.order.length - 1 ? "disabled" : ""} aria-label="Вниз">↓</button></div>`,
    )
    .join("");
}
$("#configList").addEventListener("click", (e) => {
  let b = e.target.closest("[data-move]");
  if (!b) return;
  let i = +b.dataset.move,
    j = i + +b.dataset.dir;
  [cfg.order[i], cfg.order[j]] = [cfg.order[j], cfg.order[i]];
  configList();
  render();
});
$("#configList").addEventListener("input", (e) => {
  let k = e.target.dataset.width;
  if (k) {
    cfg.widths[k] = +e.target.value;
    e.target.nextElementSibling.textContent = e.target.value;
    render();
  }
});
for (let key of ["mergeTrack", "mergeUser", "mergeAlbum"])
  $("#" + key).onchange = (e) => {
    cfg[key] = e.target.checked;
    render();
  };
$("#rowHeight").oninput = (e) => {
  cfg.rowHeight = +e.target.value;
  apply();
};
// Review formatting is scoped to the review and stored for the author or viewer.
function saveLocal(){localStorage.setItem('paletteConfig',JSON.stringify(cfg))}
let lastTextSelection=null;
function reviewById(id){for(const rows of Object.values(reviews)){let r=rows.find(r=>r.id===id);if(r)return r}return null}
function parseFormat(s){try{let x=typeof s==='string'?JSON.parse(s):s;return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}}
function styleFor(el){let r=reviewById(el.dataset.review);if(!r)return cfg.cellStyles[el.dataset.cell]||{};let a=parseFormat(r.author_format)[el.dataset.col]||{},b=r.personal_mode==='personal'&&!r.is_mine?(parseFormat(r.personal_format)[el.dataset.col]||{}):{};return {...a,...b,chars:{...(a.chars||{}),...(b.chars||{})}}}
function updateFormatChoice(){let selected=[...selection].map(id=>document.querySelector('[data-cell="'+CSS.escape(id)+'"]')).filter(Boolean),ids=[...new Set(selected.map(e=>e.dataset.review).filter(Boolean))],r=ids.length===1&&selected.every(e=>e.dataset.review===ids[0])?reviewById(ids[0]):null,box=$('#reviewFormatChoice');box.hidden=!(r&&!r.is_mine&&me);if(!box.hidden)box.querySelectorAll('input').forEach(i=>i.checked=i.value===(r.personal_mode||'author'))}
function applyCellStyles(){document.querySelectorAll('[data-cell]').forEach(el=>{let style=styleFor(el),r=reviewById(el.dataset.review);el.classList.toggle('is-selected',!cfg.toolbarFloating&&selection.has(el.dataset.cell));el.style.fontFamily=style.font==='custom'?(window.tpFontFor?.(r,!!(!r||(!r.is_mine&&r.personal_mode==='personal'&&parseFormat(r.personal_format)[el.dataset.col]?.font==='custom')))||''):style.font||'';el.style.fontSize=style.fontSize?style.fontSize+'px':'';el.style.color=style.foreground||'';el.style.backgroundColor=style.background||'';el.toggleAttribute('data-format-font',!!(style.font||style.fontSize));el.toggleAttribute('data-format-color',!!style.foreground)});updateFormatChoice()}
function applyCharColors(){document.querySelectorAll('[data-char-key]').forEach(el=>{el.querySelectorAll('[data-char-color]').forEach(x=>x.replaceWith(document.createTextNode(x.textContent)));el.normalize();let colors=el.dataset.review?styleFor(el).chars:cfg.textColors[el.dataset.charKey];if(!colors||!Object.keys(colors).length)return;let walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);let offset=0;for(let node of nodes){let frag=document.createDocumentFragment(),changed=false;for(let ch of node.nodeValue){let color=colors[offset];offset+=ch.length;if(color&&/^#[a-f\d]{6}$/i.test(color)){let span=document.createElement('span');span.dataset.charColor='1';span.style.color=color;span.textContent=ch;frag.append(span);changed=true}else frag.append(document.createTextNode(ch))}if(changed)node.replaceWith(frag)}})}
document.addEventListener('selectionchange',()=>{if(cfg.toolbarFloating)return;let sel=window.getSelection();if(!sel||sel.isCollapsed||!sel.rangeCount)return;let range=sel.getRangeAt(0),cell=range.startContainer.parentElement?.closest('[data-char-key]'),end=range.endContainer.parentElement?.closest('[data-char-key]');if(!cell||cell!==end)return;let prefix=range.cloneRange();prefix.selectNodeContents(cell);prefix.setEnd(range.startContainer,range.startOffset);let start=prefix.toString().length,len=range.toString().length;if(len>0&&len<=2000)lastTextSelection={key:cell.dataset.charKey,start,end:start+len}});
function pos(el){return {key:el.dataset.cell,col:el.dataset.col}}
function chooseRange(a,b){let cols=activeColumns(),rows=[...document.querySelectorAll('#rows .track-row')],aEl=document.querySelector('[data-cell="'+CSS.escape(a.key)+'"]'),bEl=document.querySelector('[data-cell="'+CSS.escape(b.key)+'"]');if(!aEl||!bEl)return;let y1=rows.indexOf(aEl.closest('.track-row')),y2=rows.indexOf(bEl.closest('.track-row')),x1=cols.indexOf(a.col),x2=cols.indexOf(b.col);selection.clear();for(let y=Math.min(y1,y2);y<=Math.max(y1,y2);y++)for(let x=Math.min(x1,x2);x<=Math.max(x1,x2);x++){let el=rows[y]?.querySelector('[data-col="'+cols[x]+'"]');if(el)selection.add(el.dataset.cell)}applyCellStyles()}
$('#rows').addEventListener('pointerdown',e=>{if(cfg.toolbarFloating)return;let cell=e.target.closest('[data-cell]');if(!cell||e.target.closest('button,input,textarea,select')||e.target.closest('.expand'))return;lastTextSelection=null;let point=pos(cell);if(rangeMode&&anchorCell){chooseRange(anchorCell,point);anchorCell=null;rangeMode=false;$('#rangeMode').setAttribute('aria-pressed','false');return}anchorCell=point;selection=new Set([cell.dataset.cell]);applyCellStyles();if(e.pointerType==='mouse'&&e.shiftKey){selecting=point;e.preventDefault()}});
document.addEventListener('pointermove',e=>{if(!selecting||cfg.toolbarFloating)return;let cell=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-cell]');if(cell)chooseRange(selecting,pos(cell))});document.addEventListener('pointerup',()=>selecting=null);
$('#rows').addEventListener('keydown',e=>{if(cfg.toolbarFloating)return;let el=e.target.closest('[data-cell]');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();lastTextSelection=null;anchorCell=pos(el);selection=new Set([el.dataset.cell]);applyCellStyles()}});
$('#head').addEventListener('click',e=>{if(cfg.toolbarFloating||e.target.closest('[data-resize-column]'))return;let col=e.target.closest('[data-column]')?.dataset.column;if(!col)return;lastTextSelection=null;selection=new Set([...document.querySelectorAll('#rows [data-cell][data-col="'+col+'"]')].map(el=>el.dataset.cell));anchorCell=null;applyCellStyles()});
$('#selectRow').onclick=()=>{let el=anchorCell&&document.querySelector('[data-cell="'+CSS.escape(anchorCell.key)+'"]');if(!el){toast('Сначала нажмите ячейку нужного отзыва');return}lastTextSelection=null;selection=new Set([...el.closest('.track-row').querySelectorAll('[data-cell]')].map(c=>c.dataset.cell));applyCellStyles()};
$('#rangeMode').onclick=()=>{rangeMode=!rangeMode;lastTextSelection=null;anchorCell=null;$('#rangeMode').setAttribute('aria-pressed',String(rangeMode));toast(rangeMode?'Нажмите первую и последнюю ячейки диапазона':'Режим диапазона выключен')};
const formatQueues=new Map();
function persistFormat(r){let data={action:'format',review:r.id,styles:structuredClone(parseFormat(r.is_mine?r.author_format:r.personal_format)),mode:r.is_mine?'author':(r.personal_mode||'author')};let prior=formatQueues.get(r.id)||Promise.resolve();let next=prior.then(()=>api('/api/reviews',data)).catch(e=>{toast('Не удалось сохранить оформление: '+e.message);return refresh().catch(()=>{})});formatQueues.set(r.id,next);next.finally(()=>{if(formatQueues.get(r.id)===next)formatQueues.delete(r.id)})}
$('#reviewFormatChoice').addEventListener('change',e=>{let id=[...selection][0]?.split(':')[2],r=reviewById(id);if(!r||r.is_mine||!me)return;r.personal_mode=e.target.value;persistFormat(r);applyCellStyles();applyCharColors()});
function changeStyle(el,key,value,range){let r=reviewById(el.dataset.review);if(!r){if(range){let colors=cfg.textColors[el.dataset.charKey]||={};for(let i=range.start;i<range.end;i++)colors[i]=value}else{let s=cfg.cellStyles[el.dataset.cell]||={};s[key]=value}saveLocal();return null}if(!me){toast('Войдите, чтобы сохранить оформление отзыва');return null}let field=r.is_mine?'author_format':'personal_format',formats=parseFormat(r[field]);let style=formats[el.dataset.col]||={};if(range){style.chars||={};for(let i=range.start;i<range.end;i++)style.chars[i]=value}else style[key]=value;r[field]=formats;if(!r.is_mine)r.personal_mode='personal';return r}
for(let key of ['font','fontSize','foreground','background'])$('#'+key).oninput=e=>{if(cfg.toolbarFloating)return;let v=key==='fontSize'?Math.max(12,Math.min(22,+e.target.value||15)):e.target.value,changed=new Map();if(key==='foreground'&&lastTextSelection){let el=document.querySelector('[data-char-key="'+CSS.escape(lastTextSelection.key)+'"]');if(el){let r=changeStyle(el,key,v,lastTextSelection);if(r)changed.set(r.id,r)}}else{if(!selection.size){toast('Сначала выделите текст, ячейку или столбец');return}for(let id of selection){let el=document.querySelector('[data-cell="'+CSS.escape(id)+'"]');if(el){let r=changeStyle(el,key,v);if(r)changed.set(r.id,r)}}}changed.forEach(persistFormat);applyCellStyles();applyCharColors()};

$('#alpha').oninput=e=>{cfg.alpha=+e.target.value;apply()};$('#texture').onclick=()=>{cfg.texture=!cfg.texture;apply()};
for(let [id,key] of Object.entries({globalFont:'font',globalFontSize:'fontSize',globalForeground:'foreground',globalBackground:'pageBackground',globalSurface:'background'}))$('#'+id).oninput=e=>{cfg[key]=key==='fontSize'?Math.max(12,Math.min(22,+e.target.value||15)):e.target.value;apply()};
$('#config').onclick=()=>{configList();let panel=$('#configPanel');panel.hidden=!panel.hidden;if(!panel.hidden)preparePanel(panel,$('#config'))};$('#closeConfig').onclick=()=>$('#configPanel').hidden=true;
function scaleColumns(ratio,original){for(let c of activeColumns())cfg.widths[c]=Math.max(50,Math.min(700,Math.round((original[c]||150)*ratio)))}
for(let [id,key,min] of [['tableWidth','tableWidth',280],['tableHeight','tableHeight',200]])$('#'+id).onchange=e=>{let previous=$('#tableArea').getBoundingClientRect().width;cfg[key]=e.target.value?Math.max(min,Math.min(3000,+e.target.value||min)):0;if(key==='tableWidth'&&cfg[key])scaleColumns(cfg[key]/previous,{...cfg.widths});apply();saveLocal()};
$('#resetDimensions').onclick=()=>{cfg.tableWidth=0;cfg.tableHeight=0;apply();saveLocal()};
let sizing=null;$('#tableResize').addEventListener('pointerdown',e=>{e.preventDefault();let area=$('#tableArea').getBoundingClientRect(),table=$('#tableWrap').getBoundingClientRect();sizing={kind:'table',x:e.clientX,y:e.clientY,w:area.width,h:table.height,widths:{...cfg.widths}};e.target.setPointerCapture(e.pointerId)});
$('#tableWrap').addEventListener('pointerdown',e=>{let el=e.target.closest('[data-resize-column]');if(!el||cfg.toolbarFloating)return;e.preventDefault();e.stopPropagation();let col=el.dataset.resizeColumn;sizing={kind:'column',col,x:e.clientX,w:cfg.widths[col]||150};el.setPointerCapture(e.pointerId)},true);
document.addEventListener('pointermove',e=>{if(!sizing)return;if(sizing.kind==='table'){cfg.tableWidth=Math.max(280,Math.min(3000,Math.round(sizing.w+(sizing.axis==='y'?0:(sizing.sign||1)*(e.clientX-sizing.x)))));cfg.tableHeight=Math.max(200,Math.min(3000,Math.round(sizing.h+(sizing.axis==='x'?0:(sizing.sign||1)*(e.clientY-sizing.y)))));scaleColumns(cfg.tableWidth/sizing.w,sizing.widths);let cols=activeColumns();document.documentElement.style.setProperty('--columns',cols.map(c=>(cfg.widths[c]||150)+'px').join(' '));document.documentElement.style.setProperty('--table-width',cols.reduce((n,c)=>n+(cfg.widths[c]||150),0)+'px');$('#tableArea').style.width=cfg.tableWidth+'px';$('#tableWrap').style.maxHeight=cfg.tableHeight+'px';$('#tableWidth').value=cfg.tableWidth;$('#tableHeight').value=cfg.tableHeight}else{cfg.widths[sizing.col]=Math.max(50,Math.min(700,Math.round(sizing.w+e.clientX-sizing.x)));let cols=activeColumns();document.documentElement.style.setProperty('--columns',cols.map(c=>(cfg.widths[c]||150)+'px').join(' '));document.documentElement.style.setProperty('--table-width',cols.reduce((n,c)=>n+(cfg.widths[c]||150),0)+'px')}});
document.addEventListener('pointerup',()=>{if(sizing){sizing=null;saveLocal()}});document.addEventListener('pointercancel',()=>{if(sizing){sizing=null;saveLocal()}});

document
  .querySelectorAll(".close")
  .forEach((x) => (x.onclick = () => x.closest("dialog").close()));
$("#reset").onclick = () => {
  cfg = structuredClone(defaults);
  selection.clear();
  placeToolbar();
  apply();
  toast("Настройки восстановлены. Нажмите «Сохранить».");
};
$("#save").onclick = () => {
  if (cfg.toolbarFloating)
    cfg.toolbarWidth = Math.round($("#toolbar").getBoundingClientRect().width);
  else
    cfg.toolbarDockWidth = Math.round(
      $("#toolbar").getBoundingClientRect().width,
    );
  localStorage.setItem("paletteConfig", JSON.stringify(cfg));
  toast("Конфигурация сохранена на этом устройстве");
};
$("#download").onclick = () => {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(cfg, null, 2)], { type: "application/json" }),
  );
  a.download = "palette-config.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('#uploadConfig').onclick=()=>$('#configFile').click();
$('#configFile').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{if(f.size>1000000)throw Error('Файл слишком большой');let x=JSON.parse(await f.text());if(!x||typeof x!=='object'||Array.isArray(x)||!Array.isArray(x.order)||!x.widths||typeof x.widths!=='object')throw Error('Неверный формат файла');let next=structuredClone(defaults),validCols=defaults.order;if(x.order.length!==validCols.length||new Set(x.order).size!==validCols.length||x.order.some(v=>!validCols.includes(v)))throw Error('Неверный порядок столбцов');next.order=x.order.slice();for(let k of Object.keys(defaults.widths)){if(x.widths[k]!==undefined){let v=x.widths[k];if(!Number.isFinite(v)||v<50||v>700)throw Error('Неверная ширина столбца');next.widths[k]=v}}
 for(let k of ['mergeTrack','mergeUser','mergeAlbum','texture','toolbarFloating','toolbarPinned','toolbarFollowScroll'])if(x[k]!==undefined){if(typeof x[k]!=='boolean')throw Error('Неверное значение настройки');next[k]=x[k]}
 if(x.toolbarPinMode!==undefined){if(!['page','table','free'].includes(x.toolbarPinMode))throw Error('Неверный режим закрепления');next.toolbarPinMode=x.toolbarPinMode}else next.toolbarPinMode=x.toolbarFloating?'free':'page';next.toolbarFloating=next.toolbarPinMode==='free';if(x.toolbarPinned===undefined)next.toolbarPinned=!next.toolbarFloating;if(x.toolbarFollowScroll===undefined)next.toolbarFollowScroll=next.toolbarPinMode!=='table';
 for(let [k,min,max] of [['rowHeight',50,180],['fontSize',12,22],['alpha',40,100],['tableWidth',0,3000],['tableHeight',0,3000],['toolbarLeft',0,10000],['toolbarTop',0,10000],['toolbarWidth',0,10000],['toolbarHeight',0,10000],['toolbarDockWidth',0,10000]])if(x[k]!==undefined&&x[k]!==null){if(!Number.isFinite(x[k])||x[k]<min||x[k]>max)throw Error('Неверный размер');next[k]=x[k]}
 let fonts=['system-ui, sans-serif','Arial, sans-serif','Georgia, serif','Verdana, sans-serif','monospace'],isColor=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);if(x.font!==undefined){if(!fonts.includes(x.font))throw Error('Неверный шрифт');next.font=x.font}for(let k of ['foreground','background','pageBackground'])if(x[k]!==undefined){if(!isColor(x[k]))throw Error('Неверный цвет');next[k]=x[k]}
 if(x.cellStyles!==undefined){if(!x.cellStyles||typeof x.cellStyles!=='object'||Array.isArray(x.cellStyles)||Object.keys(x.cellStyles).length>1000)throw Error('Неверное оформление');for(let [id,style] of Object.entries(x.cellStyles)){let [n,c,...rest]=id.split(':');if(rest.length||!/^\d+$/.test(n)||+n>=tracks.length||!Object.hasOwn(labels,c)||!style||typeof style!=='object'||Array.isArray(style))throw Error('Неверная ячейка');let v={};for(let [k,val] of Object.entries(style)){if(k==='font'&&(fonts.includes(val)||val==='custom'))v[k]=val;else if(k==='fontSize'&&Number.isFinite(val)&&val>=12&&val<=22)v[k]=val;else if(['foreground','background'].includes(k)&&isColor(val))v[k]=val;else throw Error('Неверное оформление ячейки')}next.cellStyles[id]=v}}
 if(x.textColors!==undefined){if(!x.textColors||typeof x.textColors!=='object'||Array.isArray(x.textColors)||Object.keys(x.textColors).length>1000)throw Error('Неверные цвета текста');let total=0;for(let [id,colors] of Object.entries(x.textColors)){let m=/^(\d+):([A-Za-z]+)(?::([a-f0-9-]{36}))?$/i.exec(id);if(!m||+m[1]>=tracks.length||!Object.hasOwn(labels,m[2])||!colors||typeof colors!=='object'||Array.isArray(colors))throw Error('Неверные цвета текста');let copy={};for(let [index,color] of Object.entries(colors)){if(!/^\d+$/.test(index)||+index>2000||!isColor(color)||++total>40000)throw Error('Неверные цвета текста');copy[index]=color}next.textColors[id]=copy}}
 cfg=next;selection.clear();lastTextSelection=null;placeToolbar();apply();saveLocal();toast('Конфигурация загружена на это устройство')}
 catch(err){toast(err instanceof SyntaxError?'Не удалось прочитать JSON':err.message||'Неверный файл конфигурации')}finally{e.target.value=''}};

$("#loginYandex").onclick = () => startLogin("yandex");
$("#login").onclick = async () => {
  if (me) {
    try {
      await api("/api/logout", {});
      sessionStorage.removeItem(TOKEN_KEY);
      location.reload();
    } catch (e) {
      toast(e.message);
    }
  } else startLogin("google");
};
function pinIcon(floating,dots){return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${dots?'<circle cx="4" cy="5" r=".8"/><circle cx="4" cy="10" r=".8"/><circle cx="4" cy="15" r=".8"/><circle cx="4" cy="20" r=".8"/>':''}<path d="M10 3h7l-1 5 3 3v2H8v-2l3-3zM13.5 13v8"/>${floating?'<path d="M14 14l7 7m0-7l-7 7" style="stroke:#ff7777;stroke-width:2.5"/>':''}</svg>`}
const toolbar = $("#toolbar"),
  dockToggle = $("#dockToggle");
function placeToolbar(){
 cfg.toolbarFloating=!cfg.toolbarPinned;let floating=cfg.toolbarFloating;
 $('#toolbarOrigin').after(toolbar);toolbar.classList.remove('table-docked','collapsed');toolbar.classList.toggle('floating',floating);
 dockToggle.innerHTML=pinIcon(floating,false);$('#drag').innerHTML=pinIcon(!cfg.toolbarFollowScroll,true);
 dockToggle.title=floating?'Закрепить панель на месте':'Разрешить перемещать и изменять панель';dockToggle.setAttribute('aria-label',dockToggle.title);dockToggle.setAttribute('aria-pressed',String(!floating));
 $('#drag').title=cfg.toolbarFollowScroll?'Отключить следование за прокруткой':'Панель следует за прокруткой';$('#drag').setAttribute('aria-label',$('#drag').title);$('#drag').setAttribute('aria-pressed',String(cfg.toolbarFollowScroll));
 document.body.classList.toggle('format-locked',floating);for(let id of ['selectRow','rangeMode','font','fontSize','foreground'])$('#'+id).disabled=floating;applyCellStyles();
 toolbar.style.transform='';toolbar.style.position=floating?(cfg.toolbarFollowScroll?'fixed':'absolute'):(cfg.toolbarFollowScroll?'sticky':'relative');
 if(floating){let w=Math.min(Math.max(220,Number(cfg.toolbarWidth)||toolbar.getBoundingClientRect().width),window.innerWidth-8);let x=Math.max(0,Math.min(Number(cfg.toolbarLeft)||0,window.innerWidth-w+(cfg.toolbarFollowScroll?0:window.scrollX)));let y=Math.max(0,Number(cfg.toolbarTop)||0);if(cfg.toolbarFollowScroll)y=Math.min(y,window.innerHeight-50);toolbar.style.width=w+'px';toolbar.style.height=cfg.toolbarHeight?Math.min(cfg.toolbarHeight,window.innerHeight-8)+'px':'';toolbar.style.left=x+'px';toolbar.style.top=y+'px'}else{toolbar.style.height='';toolbar.style.left='';toolbar.style.top=cfg.toolbarFollowScroll?'8px':'';toolbar.style.width=cfg.toolbarDockWidth?cfg.toolbarDockWidth+'px':'100%'}
}
$('#drag').onclick=()=>{let r=toolbar.getBoundingClientRect();cfg.toolbarFollowScroll=!cfg.toolbarFollowScroll;if(cfg.toolbarFloating){cfg.toolbarLeft=r.left+(cfg.toolbarFollowScroll?0:window.scrollX);cfg.toolbarTop=r.top+(cfg.toolbarFollowScroll?0:window.scrollY)}placeToolbar();saveLocal()};
dockToggle.onclick=()=>{if(cfg.toolbarPinned){let r=toolbar.getBoundingClientRect();cfg.toolbarWidth=r.width;cfg.toolbarHeight=null;cfg.toolbarLeft=Math.max(0,r.left+(cfg.toolbarFollowScroll?0:window.scrollX));cfg.toolbarTop=Math.max(0,r.top+(cfg.toolbarFollowScroll?0:window.scrollY))}cfg.toolbarPinned=!cfg.toolbarPinned;placeToolbar();saveLocal()};
window.addEventListener('resize',()=>{if(cfg.toolbarFloating)placeToolbar()});placeToolbar();
function preparePanel(panel,anchor){
 if(panel.dataset.placed)return;
 const rect=anchor.getBoundingClientRect(),w=Math.min(panel.id==='configPanel'?560:380,window.innerWidth-24);
 panel.style.width=w+'px';panel.style.height=Math.min(panel.scrollHeight,Math.round(window.innerHeight*.7))+'px';panel.style.left=Math.max(4,Math.min(rect.left,window.innerWidth-w-4))+'px';
 panel.style.top=Math.max(4,Math.min(rect.bottom+6,window.innerHeight-panel.offsetHeight-4))+'px';panel.dataset.placed='1';
}
function updateSortButton(){let old=reviewOrder==='old',btn=$('#reviewSort');btn.innerHTML=`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h10M4 10h7M4 15h4M18 4v16m-3-3 3 3 3-3" ${old?'transform="rotate(180 18 12)"':''}/></svg>`;btn.title=(old?'Сначала старые':'Сначала новые')+'. Нажмите для смены порядка; удерживайте для периода';btn.setAttribute('aria-label',btn.title);$('#dateFilterButton').innerHTML=`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM8 3v6M16 3v6M4 10h16"/></svg>`;$('#dateFilterButton').classList.toggle('active',!!(reviewDateFrom||reviewDateTo))}
function openDatePanel(){let p=$('#filterPanel');renderFilter('dates');p.hidden=false;preparePanel(p,$('#reviewSort'))}
let sortTimer=null,sortHeld=false;$('#reviewSort').addEventListener('pointerdown',e=>{if(e.button!==0)return;sortHeld=false;sortTimer=setTimeout(()=>{sortHeld=true;openDatePanel()},550)});for(const ev of ['pointerup','pointercancel','pointerleave'])$('#reviewSort').addEventListener(ev,()=>{clearTimeout(sortTimer);sortTimer=null});$('#reviewSort').addEventListener('click',()=>{if(sortHeld){sortHeld=false;return}reviewOrder=reviewOrder==='old'?'new':'old';render();updateSortButton()});$('#reviewSort').addEventListener('contextmenu',e=>{e.preventDefault();clearTimeout(sortTimer);openDatePanel()});$('#dateFilterButton').onclick=openDatePanel;updateSortButton();
function setPanelRect(panel,box){let x=box.x,y=box.y;if(panel.id==='toolbar'&&!cfg.toolbarFollowScroll){x+=window.scrollX;y+=window.scrollY}panel.style.left=Math.round(x)+'px';panel.style.top=Math.round(y)+'px';panel.style.width=Math.round(box.w)+'px';panel.style.height=Math.round(box.h)+'px';if(panel.id==='toolbar'){cfg.toolbarLeft=x;cfg.toolbarTop=y;cfg.toolbarWidth=box.w;cfg.toolbarHeight=box.h}}
function bindWindow(panel,dragSelector){
 let moving=null;
 panel.addEventListener('pointerdown',e=>{
  if(panel.id==='toolbar'&&!cfg.toolbarFloating)return;
  let r=panel.getBoundingClientRect(),m=10,left=e.clientX-r.left<m,right=r.right-e.clientX<m,top=e.clientY-r.top<m,bottom=r.bottom-e.clientY<m;
  let edge=(left?'w':right?'e':'')+(top?'n':bottom?'s':'');
  if(!edge&&e.target.closest('button,input,select,textarea,a,label,[data-resize-column]'))return;
  e.preventDefault();e.stopPropagation();moving={edge,x:e.clientX,y:e.clientY,lastY:e.clientY,scroll:panel.scrollTop,touch:e.pointerType==='touch',ready:e.pointerType!=='touch'||!!edge,box:{x:r.left,y:r.top,w:r.width,h:r.height}};if(moving.touch&&!edge){let d=moving;d.timer=setTimeout(()=>{if(moving===d&&!d.scrolling)d.ready=true},300)}panel.setPointerCapture(e.pointerId);
 },true);
 panel.addEventListener('pointermove',e=>{
  if(!moving){if(e.pointerType==='mouse'){let r=panel.getBoundingClientRect(),m=10,l=e.clientX-r.left<m,rr=r.right-e.clientX<m,t=e.clientY-r.top<m,b=r.bottom-e.clientY<m;panel.style.cursor=(l||rr)&&(t||b)?((l&&t)||(rr&&b)?'nwse-resize':'nesw-resize'):(l||rr)?'ew-resize':(t||b)?'ns-resize':''}return}let d=moving,dx=e.clientX-d.x,dy=e.clientY-d.y;if(d.touch&&!d.ready&&!d.edge){if(Math.hypot(dx,dy)>8){d.scrolling=true;clearTimeout(d.timer);panel.scrollTop=d.scroll-dy}return}let b={...d.box},minW=Math.min(220,window.innerWidth-8),minH=Math.min(100,window.innerHeight-8);
  if(!d.edge){b.x=Math.max(0,Math.min(window.innerWidth-b.w,b.x+dx));b.y=Math.max(0,Math.min(window.innerHeight-b.h,b.y+dy))}
  else{
   if(d.edge.includes('e'))b.w=Math.max(minW,Math.min(window.innerWidth-b.x,d.box.w+dx));
   if(d.edge.includes('s'))b.h=Math.max(minH,Math.min(window.innerHeight-b.y,d.box.h+dy));
   if(d.edge.includes('w')){b.x=Math.max(0,Math.min(d.box.x+d.box.w-minW,d.box.x+dx));b.w=d.box.w+d.box.x-b.x}
   if(d.edge.includes('n')){b.y=Math.max(0,Math.min(d.box.y+d.box.h-minH,d.box.y+dy));b.h=d.box.h+d.box.y-b.y}
  }setPanelRect(panel,b);
 });
 const end=()=>{if(moving){clearTimeout(moving.timer);if(panel.id==='toolbar')saveLocal()}moving=null};panel.addEventListener('pointerup',end);panel.addEventListener('pointercancel',end);
}
bindWindow($('#filterPanel'),'.filter-title');bindWindow($('#configPanel'),'.panel-head');bindWindow(toolbar,'#drag');
for(const panel of [$('#filterPanel'),$('#configPanel')]){let t=null;panel.addEventListener('touchstart',e=>{if(e.target.closest('button,input,select,textarea,a,label')&&e.touches.length===1)t={y:e.touches[0].clientY,start:e.touches[0].clientY,scroll:panel.scrollTop}}, {passive:true});panel.addEventListener('touchmove',e=>{if(!t||e.touches.length!==1)return;let delta=e.touches[0].clientY-t.start;if(Math.abs(delta)>8){panel.scrollTop=t.scroll-delta;e.preventDefault()}},{passive:false});panel.addEventListener('touchend',()=>t=null);panel.addEventListener('touchcancel',()=>t=null)}


window.addEventListener('resize',()=>{for(const panel of [$('#filterPanel'),$('#configPanel')]){if(panel.hidden||!panel.dataset.placed)continue;let r=panel.getBoundingClientRect(),w=Math.min(r.width,window.innerWidth-8),h=Math.min(r.height,window.innerHeight-8);setPanelRect(panel,{x:Math.max(0,Math.min(r.left,window.innerWidth-w)),y:Math.max(0,Math.min(r.top,window.innerHeight-h)),w,h})}});

apply();
const routeReady=selectRoute();
async function loadAccount(){me=(await api('/api/me')).user;$('#login').textContent=me?'Выйти · '+me.display_name:'Войти через Google';$('#loginYandex').hidden=!!me;$('#profileButton').hidden=!me;await refresh()}
(async()=>{try{await routeReady;if(sessionStorage.getItem('trackPalettePopup')){await exchangeHandoff();return}await exchangeHandoff();await loadAccount();$('#connectionStatus').textContent=''}catch(e){$('#connectionStatus').textContent='Нет соединения';toast(e.message||'Не удалось подключиться к базе')}})();
