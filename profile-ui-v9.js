(() => {
 const emojis=['🧟','🧠','💀','🤖','🥷','👨‍🚀','🍄','🕷️','👻','🦇','🐸','😎','🐱','🐶','🦊','🐼','🦖','👽','🎃','🐙','🦄','🐲','🤡','🥶'];
 const moodValues=['😎','😡','😴','🤔','🥳','😈','🧟','💀','🔥','❤️','🎮','🍄'],moodNames=['Круто','Злость','Сонливость','Задумчивость','Праздник','Озорство','Зомби','Череп','Огонь','Любовь','Игра','Гриб'];
 function moodIcon(value){let i=moodValues.indexOf(value);return i<0?'':`<span role="img" aria-label="${moodNames[i]}" style="display:inline-block;flex:none;width:1em;height:1em;vertical-align:-.12em;background-image:url(data:image/png;base64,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);background-size:400% 300%;background-repeat:no-repeat;background-position:${i%4*100/3}% ${Math.floor(i/4)*50}%"></span>`}
 const moods=['','😎','😡','😴','🤔','🥳','😈','🧟','💀','🔥','❤️','🎮','🍄'];
 const frames={none:['Без рамки','transparent'],gold:['Золото','linear-gradient(135deg,#fff3a0,#e0a800 45%,#fff0a8 60%,#b87800)'],neon:['Неон','linear-gradient(135deg,#00f0ff,#ff2bd6)'],fire:['Огонь','conic-gradient(#ff3b00,#ffb300,#ff3b00,#a80000,#ff3b00)'],ice:['Лёд','conic-gradient(#e8fbff,#6fd3ff,#fff,#3a8dff,#e8fbff)'],rainbow:['Радуга','conic-gradient(red,orange,yellow,lime,cyan,blue,magenta,red)'],toxic:['Токсик','conic-gradient(#39ff14,#0a4d00,#b6ff00,#0a4d00,#39ff14)'],blood:['Кровь','linear-gradient(135deg,#ff2b2b,#4a0000)'],galaxy:['Галактика','conic-gradient(#12002b,#6a00ff,#00c8ff,#ff00c8,#12002b)'],mushroom:['Гриб','repeating-conic-gradient(#e52521 0 15deg,#fff 15deg 30deg)'],pipe:['Труба','linear-gradient(90deg,#005800,#00a800 30%,#b8f818 45%,#00a800 60%,#005800)'],custom:['Своя рамка','transparent']};
 const ornaments={none:['Нет',''],crown:['Корона','👑'],hat:['Цилиндр','🎩'],helm:['Каска','🪖'],halo:['Нимб','😇'],phones:['Наушники','🎧'],shroom:['Гриб','🍄'],star:['Звезда','⭐'],flame:['Огонёк','🔥'],web:['Паутина','🕸️'],skull:['Череп','💀'],custom:['Своё','']};
 const helmetImage='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5NiA5NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzaGVsbCIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiM3NzhiMzIiLz48c3RvcCBvZmZzZXQ9Ii41NiIgc3RvcC1jb2xvcj0iIzU2NmIyNCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzM0NDgxOSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJyaW0iIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjNTY2NjI3Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMjkzNzE4Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZD0iTTQxIDY1YzQgMTMgMTAgMjMgMjAgMjQgOSAxIDE0LTcgMTYtMTlsLTctM2MtMiAxMC01IDE0LTkgMTQtNS0xLTktOS0xMS0xOHoiIGZpbGw9IiM0OTNiMjgiIHN0cm9rZT0iIzI0MmIxOSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PHBhdGggZD0iTTExIDU4QzcgNTEgOSAzNSAxNSAyNSAyMiAxMyAzNCA4IDQ3IDljMTYgMSAyNSA5IDMxIDIxIDQgOCA2IDE2IDkgMjAgMSAyIDQgMyA1IDYtMiA1LTEwIDYtMTggOGwtNDcgOWMtOSAxLTE4LTEtMjAtNS0xLTMgMS02IDQtMTB6IiBmaWxsPSJ1cmwoI3NoZWxsKSIgc3Ryb2tlPSIjMjczOTFhIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cGF0aCBkPSJNMTAgNjBjMTEgNCAyNSAzIDM5IDAgMTctNCAyOC03IDM3LTggNCAwIDYgMiA2IDQtMyA2LTE0IDgtMjMgMTBsLTQwIDhjLTExIDItMTkgMC0yMi00LTItMyAwLTcgMy0xMHoiIGZpbGw9InVybCgjcmltKSIgc3Ryb2tlPSIjMjkzOTFiIiBzdHJva2Utd2lkdGg9IjIuNSIvPjxwYXRoIGQ9Ik0xOCAzM2M1LTEzIDE3LTE5IDI4LTE4IiBmaWxsPSJub25lIiBzdHJva2U9IiNhNGI0NWEiIHN0cm9rZS13aWR0aD0iMyIgb3BhY2l0eT0iLjM4IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNNTAgNjZsNiAxMyIgc3Ryb2tlPSIjOGU3NzUwIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9Ii43Ii8+PC9zdmc+Cg==';
 const ornamentVisual=k=>k==='helm'?`<img src="${helmetImage}" alt="" style="width:1em;height:1em;display:inline-block;object-fit:contain;vertical-align:middle">`:ornaments[k][1];
 const banners={night:['Ночь','linear-gradient(135deg,#0b1030,#2a1a5e 60%,#6a2a9a)'],blood:['Кровавая луна','radial-gradient(circle at 80% 32%,#ffd0d0 0 5%,#d01818 6% 13%,transparent 14%),linear-gradient(180deg,#1a0006,#4a0010)'],toxic:['Токсик','linear-gradient(135deg,#032b0e,#0a7a2c 60%,#b6ff00)'],ocean:['Океан','linear-gradient(135deg,#00122e,#005f99 60%,#00d4ff)'],sunset:['Закат','linear-gradient(135deg,#2b0a3d,#c2185b 55%,#ffb300)'],mario:['Грибное королевство','linear-gradient(180deg,#5c94fc 0 70%,#00a800 70% 78%,#c84c0c 78%)'],mono:['Монохром','linear-gradient(135deg,#111,#555 60%,#bbb)'],sakura:['Сакура','linear-gradient(135deg,#ffc2d9,#ff7aa8 60%,#9b3dff)'],ember:['Угли','linear-gradient(180deg,#120000,#7a1500 70%,#ff6a00)'],aurora:['Аврора','linear-gradient(120deg,#001a2b,#00ffa3,#7a00ff,#001a2b)']};
 const defaults={avatarKind:'account',emoji:'🧟',icon:0,shape:'circle',frame:'none',frameImage:'',frameWidth:3,frameAnimate:true,accessory:'none',ax:0,ay:-.52,size:1,banner:'night',bannerImage:'',mood:'',status:'',color:'#b0a4ff'};
 let draft=null,picture=null,activeOrn=0;
 const $p=s=>document.querySelector(s),e=esc;

 const fontValid=d=>typeof d==='string'&&d.length<=136550&&/^data:application\/octet-stream;base64,(AAEAAA|T1RUTw|d09GMg|d09GRg)[A-Za-z0-9+/]+=*$/.test(d);
 const fontLoads=new Map();
 async function loadFont(hash,data){if(!/^[a-f0-9]{64}$/.test(hash)||!fontValid(data))throw Error('Неверный файл шрифта');if(fontLoads.has(hash))return fontLoads.get(hash);let job=(async()=>{const bin=Uint8Array.from(atob(data.split(',')[1]),c=>c.charCodeAt(0));let actual=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bin))].map(x=>x.toString(16).padStart(2,'0')).join('');if(actual!==hash)throw Error('Шрифт повреждён');const face=new FontFace('UserFont'+hash,bin);await face.load();document.fonts.add(face);return 'UserFont'+hash})();fontLoads.set(hash,job);try{return await job}catch(e){fontLoads.delete(hash);throw e}}
 function ensureFont(r,d){if(!d.fontHash)return '';let family='UserFont'+d.fontHash;if(!fontLoads.has(d.fontHash)){if(d.fontData)loadFont(d.fontHash,d.fontData).catch(()=>{});else if(r.id){let task=api('/api/reviews',{action:'font-get',review:r.id}).then(x=>{fontLoads.delete(d.fontHash);return loadFont(d.fontHash,x.fontData)}).catch(()=>{fontLoads.delete(d.fontHash)});fontLoads.set(d.fontHash,task)}}return family}
 window.tpFontFor=(r,isPersonal=false)=>{let d=isPersonal?appearance(me||{}):appearance(r||{});return ensureFont(isPersonal?{}:r||{},d)};
 async function uploadFont(file){if(!me)throw Error('Для загрузки шрифта войдите в аккаунт');if(!file||file.size>102400||file.size<12)throw Error('Выберите TTF, OTF, WOFF или WOFF2 размером до 100 КБ');const bytes=new Uint8Array(await file.arrayBuffer());let bin='';for(let i=0;i<bytes.length;i+=8192)bin+=String.fromCharCode(...bytes.subarray(i,i+8192));let data='data:application/octet-stream;base64,'+btoa(bin);if(!fontValid(data))throw Error('Неизвестный формат шрифта');let hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(x=>x.toString(16).padStart(2,'0')).join('');await loadFont(hash,data);await api('/api/reviews',{action:'font-save',fontData:data,fontHash:hash});me=(await api('/api/me')).user;if(draft){draft.fontData=data;draft.fontHash=hash;nameEditor();preview()}document.querySelector('#fontCustomOption').hidden=false;return hash}
 $p('#pvNickFontFile').onchange=async ev=>{try{await uploadFont(ev.target.files[0]);problem();toast('Шрифт загружен в профиль')}catch(e){problem(e.message)}finally{ev.target.value=''}};
 for(const event of ['focus','pointerdown'])$p('#font').addEventListener(event,()=>{$p('#fontCustomOption').hidden=!appearance(me||{}).fontHash});
 $p('#toolbarFontFile').onchange=async ev=>{try{await uploadFont(ev.target.files[0]);toast('Шрифт загружен. Выберите «Свой шрифт»')}catch(e){toast(e.message)}finally{ev.target.value=''}};

 function appearance(r){let data;try{data=typeof r.profile_appearance==='string'?JSON.parse(r.profile_appearance):r.profile_appearance}catch{}let d={...defaults,...(data&&typeof data==='object'?data:{})};if(!data){d.shape=r.avatar_shape==='square'?'square':'circle';if(r.custom_avatar)d.avatarKind='photo'}if(!['account','photo','emoji','icon'].includes(d.avatarKind))d.avatarKind='account';if(!emojis.includes(d.emoji))d.emoji=defaults.emoji;if(!Number.isInteger(d.icon)||d.icon<0||d.icon>19)d.icon=0;if(!['circle','round','square'].includes(d.shape))d.shape='circle';if(!Object.hasOwn(frames,d.frame))d.frame='none';if(typeof d.frameImage!=='string'||!/^data:image\/(png|webp);base64,[A-Za-z0-9+/]+=*$/.test(d.frameImage)||d.frameImage.length>80000)d.frameImage='';if(d.frame==='custom'&&!d.frameImage)d.frame='none';if(!Number.isInteger(d.frameWidth)||d.frameWidth<0||d.frameWidth>16)d.frameWidth=3;if(typeof d.frameAnimate!=='boolean')d.frameAnimate=true;if(!Object.hasOwn(ornaments,d.accessory))d.accessory='none';if(!Object.hasOwn(banners,d.banner))d.banner='night';if(!moods.includes(d.mood))d.mood='';if(typeof d.status!=='string')d.status='';if(!/^#[0-9a-f]{6}$/i.test(d.color||''))d.color=defaults.color;for(const [k,min,max,def] of [['ax',-1.5,1.5,0],['ay',-1.15,1.4,-.52],['size',.5,2.5,1]])if(typeof d[k]!=='number'||!Number.isFinite(d[k])||d[k]<min||d[k]>max)d[k]=def;if(!Array.isArray(d.items))d.items=d.accessory==='none'?[]:[{kind:d.accessory,ax:d.ax,ay:d.ay,size:d.size}];d.items=d.items.slice(0,8).filter(x=>x&&Object.hasOwn(ornaments,x.kind)&&x.kind!=='none'&&(x.kind!=='custom'||(typeof x.image==='string'&&x.image.length<=15000&&/^data:image\/(png|webp);base64,[A-Za-z0-9+/]+=*$/.test(x.image)))&&Number.isFinite(x.ax)&&x.ax>=-1.5&&x.ax<=1.5&&Number.isFinite(x.ay)&&x.ay>=-1.15&&x.ay<=1.4&&Number.isFinite(x.size)&&x.size>=.5&&x.size<=2.5).map(x=>({...x}));if(typeof d.bannerImage!=='string'||!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(d.bannerImage)||d.bannerImage.length>55000)d.bannerImage='';return d}
 function imageFor(r,d){if(d.avatarKind==='emoji')return null;if(d.avatarKind==='icon')return window.PALETTE_GAME_ICONS[d.icon];if(d.avatarKind==='account')return r.provider_avatar||(r.provider_avatar===undefined?r.avatar_url:null);return r.custom_avatar||r.avatar_url||null}
 function face(r,d){let src=imageFor(r,d);return src?`<img src="${e(src)}" alt="" referrerpolicy="no-referrer">`:e(d.avatarKind==='emoji'?d.emoji:(r.display_name||'?')[0].toUpperCase())}
 function ring(r,d,drag=false){let radius={circle:'50%',round:'26%',square:'8px'}[d.shape],items=d.items||[];return `<span class="pv-ring${d.frameAnimate?'':' pv-static'}${d.frame==='custom'?' pv-image-frame':''}" style="--frame-pad:${d.frameWidth/96}em;--ring-radius:${radius};--ring-bg:${d.frame==='custom'&&d.frameImage?'url(&quot;'+e(d.frameImage)+'&quot;) center/100% 100%':frames[d.frame][1]}"><span class="pv-frame" aria-hidden="true"></span><span class="pv-face">${face(r,d)}</span>${items.map((item,i)=>`<span class="pv-ornament${drag?' drag':''}" style="--orn-left:${50+item.ax*100}%;--orn-top:${50+item.ay*100}%;--orn-font:${34.56*item.size}px;z-index:${i+2}" ${drag?`data-pv-drag="${i}" title="Перетащите; дважды нажмите для удаления"`:''}>${item.kind==='custom'?`<img src="${e(item.image)}" alt="">`:ornamentVisual(item.kind)}</span>`).join('')}</span>`}
 function syncOld(){let item=draft.items[0];draft.accessory=item?.kind||'none';draft.ax=item?.ax??0;draft.ay=item?.ay??-.52;draft.size=item?.size??1}


 const nickFonts={'custom':'custom','default':'','arial':'Arial, sans-serif','georgia':'Georgia, serif','verdana':'Verdana, sans-serif','mono':'monospace'};
 let nickSelection=new Set();
 function splitNick(name){return typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(name)].map(x=>x.segment):Array.from(name)}
 function nickName(){return $p('#profileName').value.trim()||me.provider_name||me.display_name||'Пользователь'}
 function nickStyle(d,name){return d.nickname&&d.nickname.text===name&&Array.isArray(d.nickname.styles)?d.nickname.styles:[]}
 function nickHtml(name,d,r={}){let styles=nickStyle(d,name);return splitNick(name).map((ch,i)=>{let v=styles.find(x=>x.i===i)||{},color=/^#[a-f\d]{6}$/i.test(v.c||'')?v.c:'',font=v.f==='custom'?ensureFont(r,d):(nickFonts[v.f]||'');return `<span class="pv-name-char" style="${color?'color:'+color+';':''}${font?'font-family:'+font+';':''}">${e(ch)}</span>`}).join('')}
 function nameEditor(){let name=nickName(),box=$p('#pvNickLetters');if(!box)return;$p('#pvNickCustom').hidden=!draft.fontHash;let styles=nickStyle(draft,name),letters=splitNick(name);nickSelection=new Set([...nickSelection].filter(i=>i<letters.length));box.innerHTML=letters.map((ch,i)=>`<button type="button" data-nick-index="${i}" aria-label="Буква ${i+1}: ${e(ch)}" aria-pressed="${nickSelection.has(i)}">${nickHtml(ch,{fontHash:draft.fontHash,fontData:draft.fontData,nickname:{text:ch,styles:styles.filter(x=>x.i===i).map(x=>({...x,i:0}))}})}</button>`).join('');$p('#pvNickCount').textContent=nickSelection.size?'Выбрано: '+nickSelection.size:'Нажмите на буквы, которые хотите оформить';}
 function applyNick(key,value){let name=nickName();if(!nickSelection.size){problem('Сначала выберите буквы ника');return}let styles=nickStyle(draft,name).map(x=>({...x}));for(let i of nickSelection){let v=styles.find(x=>x.i===i);if(!v){v={i};styles.push(v)}if(value)v[key]=value;else delete v[key]}draft.nickname={text:name,styles:styles.filter(x=>x.c||x.f).sort((a,b)=>a.i-b.i)};problem();nameEditor();preview()}
 const baseCell=cell;cell=function(c,t,r,i){let html=baseCell(c,t,r,i);if(r&&(c==='user'||c==='nickname')){let name=esc(r.display_name),pos=html.lastIndexOf(name);if(pos>=0)html=html.slice(0,pos)+nickHtml(r.display_name,appearance(r),r)+html.slice(pos+name.length)}return html};
 
 avatar=function(r){return ring(r,appearance(r))};
 function hero(r,d,drag=false){let bg=d.bannerImage?`url(&quot;${e(d.bannerImage)}&quot;) center/cover`:banners[d.banner][1];return `<div class="pv-hero" style="--profile-accent:${d.color}"><div class="pv-banner" style="background:${bg}"></div><div class="pv-hero-main">${ring(r,d,drag)}<h3>${nickHtml(r.display_name||'Пользователь',d,r)}</h3><div class="pv-status">${d.mood?moodIcon(d.mood):''}${d.mood&&d.status?' ':''}${e(d.status)}</div>${r.description?`<p class="pv-bio">${e(r.description)}</p>`:''}</div></div>`}
 $('#rows').addEventListener('click',ev=>{let id=ev.target.closest('[data-profile]')?.dataset.profile;if(!id)return;let r=Object.values(reviews).flat().find(x=>x.id===id);if(r)$('#profileContent').innerHTML=`<div class="pv-view">${hero(r,appearance(r))}</div>`});
 function preview(){let r={display_name:$p('#profileName').value.trim()||me.provider_name||me.display_name,description:$p('#profileDescription').value,custom_avatar:picture,provider_avatar:me.provider_avatar,avatar_url:picture||me.provider_avatar};$p('#profileHero').innerHTML=hero(r,draft,true)}
 function btn(label,key,value,current,visual=''){return `<button class="pv-choice" type="button" data-pv-key="${e(key)}" data-pv-value="${e(value)}" aria-pressed="${String(value===current)}" title="${e(label)}" aria-label="${e(label)}">${visual||e(label)}</button>`}
 function symbolSticker(value){for(const side of [96,72,56,40]){const c=document.createElement('canvas');c.width=c.height=side;const ctx=c.getContext('2d');ctx.font=`${side*.68}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(value,side/2,side/2,side*.9);const data=c.toDataURL('image/png');if(data.length<=15000)return data}return ''}
 function options(){
  $p('#pvMood').innerHTML=moods.map(x=>btn(x?(moodNames[moodValues.indexOf(x)]||x):'Без настроения','mood',x,draft.mood,x?moodIcon(x):'∅')).join('');
  $p('#pvKind').innerHTML=[['emoji','Эмодзи'],['icon','Набор иконок'],['account','Аккаунт'],['photo','Своё фото']].map(([k,n])=>btn(n,'avatarKind',k,draft.avatarKind)).join('');
  $p('#pvEmoji').hidden=draft.avatarKind!=='emoji';$p('#pvEmoji').innerHTML=emojis.map(x=>btn('Эмодзи '+x,'emoji',x,draft.emoji,x)).join('');
  $p('#pvIcons').hidden=draft.avatarKind!=='icon';$p('#pvIcons').innerHTML=window.PALETTE_GAME_ICONS.map((src,i)=>btn('Иконка '+(i+1),'icon',String(i),String(draft.icon),`<img src="${src}" alt="">`)).join('');
  $p('#pvPhotoBox').hidden=draft.avatarKind!=='photo';
  $p('#pvShape').innerHTML=[['circle','Круг'],['round','Скруглённый'],['square','Квадрат']].map(([k,n])=>btn(n,'shape',k,draft.shape)).join('');
  $p('#pvFrames').innerHTML=Object.entries(frames).filter(([k])=>k!=='custom'||draft.frameImage).map(([k,[n]])=>btn(n,'frame',k,draft.frame,`${ring({...me,custom_avatar:picture,avatar_url:picture||me.provider_avatar},{...draft,frame:k,accessory:'none',items:[]})}<small>${e(n)}</small>`)).join('');
  $p('#pvOrnaments').innerHTML=Object.entries(ornaments).filter(([k])=>k!=='custom').map(([k,[n,x]])=>btn(n,'accessory',k,draft.items[activeOrn]?.kind||'none',`<span style="font-size:22px">${ornamentVisual(k)||'∅'}</span><small>${e(n)}</small>`)).join('');
  $p('#pvBanners').innerHTML=Object.entries(banners).map(([k,[n,bg]])=>btn(n,'banner',k,draft.banner,`<span class="pv-mini" style="background:${bg}"></span><small>${e(n)}</small>`)).join('');
  $p('#pvLayers').innerHTML=draft.items.map((x,i)=>`<div class="pv-layer"><button type="button" data-layer="${i}" aria-pressed="${i===activeOrn}">${i+1}. ${x.kind==='helm'?'':ornaments[x.kind][1]} ${e(ornaments[x.kind][0])}</button><button type="button" data-layer-move="${i}" data-dir="-1" aria-label="Переместить слой ниже">↓</button><button type="button" data-layer-move="${i}" data-dir="1" aria-label="Переместить слой выше">↑</button><button type="button" data-layer-remove="${i}" aria-label="Удалить украшение">×</button></div>`).join('');let item=draft.items[activeOrn]||{ax:0,ay:-.52,size:1};$p('#pvFrameWidth').value=draft.frameWidth;$p('#pvFrameAnimate').checked=draft.frameAnimate;$p('#pvSize').value=item.size;$p('#pvX').value=item.ax;$p('#pvY').value=item.ay;$p('#pvRemoveBanner').hidden=!draft.bannerImage;
 }
 function problem(message=''){$p('#pvError').textContent=message}
 function open(){if(!me)return;problem();draft=appearance(me);activeOrn=0;nickSelection.clear();if(draft.fontHash&&draft.fontData)ensureFont({},draft);picture=me.custom_avatar||null;if(!me.profile_appearance&&picture)draft.avatarKind='photo';$p('#profileName').value=me.custom_name||'';$p('#profileName').placeholder=me.provider_name||'Имя аккаунта';$p('#profileDescription').value=me.description||'';$p('#pvStatus').value=draft.status;$p('#pvPhoto').value='';$p('#pvBannerFile').value='';$p('#pvFrameFile').value='';$p('#pvCustomOrn').value='';$p('#pvOrnamentText').value='';options();nameEditor();preview();$('#profileDialog').showModal()}
 $('#profileButton').onclick=open;
 $p('#pvOrnamentText').addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();$p('#pvAddOrnamentText').click()}});
 $('#profileForm').addEventListener('input',ev=>{if(ev.target.id==='profileName'){nickSelection.clear();nameEditor()}if(ev.target.id==='pvStatus')draft.status=ev.target.value;if(ev.target.id==='pvFrameWidth')draft.frameWidth=+ev.target.value;if(ev.target.id==='pvFrameAnimate')draft.frameAnimate=ev.target.checked;if(['pvX','pvY','pvSize'].includes(ev.target.id)&&draft.items[activeOrn]){draft.items[activeOrn][{pvX:'ax',pvY:'ay',pvSize:'size'}[ev.target.id]]=+ev.target.value;syncOld()}if(['pvStatus','pvX','pvY','pvSize','pvFrameWidth','pvFrameAnimate','profileName','profileDescription'].includes(ev.target.id))preview()});
 $('#profileForm').addEventListener('click',ev=>{let t=ev.target.closest('button');if(!t)return;
  if(t.id==='pvAddOrnamentText'){let input=$p('#pvOrnamentText'),value=input.value.trim();if(!value){problem('Введите символ или эмодзи');return}if(draft.items.length>=8||draft.items.filter(x=>x.kind==='custom').length>=4){problem('До 8 украшений, из них до 4 своих');return}let image=symbolSticker(value);if(!image){problem('Не удалось создать украшение');return}draft.items.push({kind:'custom',image,ax:0,ay:-.52,size:1});activeOrn=draft.items.length-1;input.value='';syncOld();problem();options();preview();return}
  if(t.dataset.nickIndex!==undefined){let i=+t.dataset.nickIndex;nickSelection.has(i)?nickSelection.delete(i):nickSelection.add(i);nameEditor();return}
  if(t.id==='pvNickClear'){applyNick('c','');applyNick('f','');return}
  if(t.dataset.layer!==undefined){activeOrn=+t.dataset.layer;options();preview();return}
  if(t.dataset.layerRemove!==undefined){draft.items.splice(+t.dataset.layerRemove,1);activeOrn=Math.min(activeOrn,Math.max(0,draft.items.length-1));syncOld();options();preview();return}
  if(t.dataset.layerMove!==undefined){let i=+t.dataset.layerMove,j=i+(+t.dataset.dir);if(j>=0&&j<draft.items.length){[draft.items[i],draft.items[j]]=[draft.items[j],draft.items[i]];activeOrn=j;syncOld();options();preview()}return}
  let key=t.dataset.pvKey,val=t.dataset.pvValue;if(!key)return;
  if(key==='accessory'){if(val==='none'){draft.items=[];activeOrn=0}else if(draft.items.length<8){draft.items.push({kind:val,ax:0,ay:-.52,size:1});activeOrn=draft.items.length-1}else{problem('Можно добавить до 8 украшений');return}syncOld()}else{draft[key]=key==='icon'?+val:val;if(key==='banner')draft.bannerImage=''}options();preview()});
 $p('#pvNickFont').onchange=ev=>applyNick('f',ev.target.value==='default'?'':ev.target.value);$p('#pvNickColor').oninput=ev=>applyNick('c',ev.target.value);
 let lastTap={i:-1,at:0};
 $('#profileHero').addEventListener('pointerdown',ev=>{let handle=ev.target.closest('[data-pv-drag]');if(!handle)return;ev.preventDefault();let i=+handle.dataset.pvDrag,item=draft.items[i];if(!item)return;activeOrn=i;let r=handle.parentElement.getBoundingClientRect(),sx=ev.clientX,sy=ev.clientY;handle.setPointerCapture(ev.pointerId);function move(x){item.ax=+Math.max(-1.5,Math.min(1.5,(x.clientX-r.left-r.width/2)/r.width)).toFixed(3);item.ay=+Math.max(-1.15,Math.min(1.4,(x.clientY-r.top-r.height/2)/r.height)).toFixed(3);handle.style.setProperty('--orn-left',(50+item.ax*100)+'%');handle.style.setProperty('--orn-top',(50+item.ay*100)+'%');syncOld();$p('#pvX').value=item.ax;$p('#pvY').value=item.ay}function end(x){handle.removeEventListener('pointermove',move);handle.removeEventListener('pointerup',end);handle.removeEventListener('pointercancel',end);let now=Date.now(),tap=Math.hypot(x.clientX-sx,x.clientY-sy)<8;if(tap&&lastTap.i===i&&now-lastTap.at<400){draft.items.splice(i,1);activeOrn=Math.max(0,Math.min(i,draft.items.length-1));lastTap={i:-1,at:0};syncOld();options();preview()}else{lastTap=tap?{i,at:now}:{i:-1,at:0};options()}}handle.addEventListener('pointermove',move);handle.addEventListener('pointerup',end);handle.addEventListener('pointercancel',end)});
 $('#pvCustomOrn').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;try{if(draft.items.length>=8||draft.items.filter(x=>x.kind==='custom').length>=4)throw Error('До 8 украшений, из них до 4 своих');if(f.size>5*1024*1024||!['image/png','image/webp'].includes(f.type))throw Error('Выберите PNG или WebP до 5 МБ');const src=await readFile(f),im=new Image();im.src=src;await im.decode();let data='';for(const side of [96,72,56,40]){let c=document.createElement('canvas');c.width=c.height=side;c.getContext('2d').drawImage(im,0,0,side,side);data=c.toDataURL('image/png');if(data.length<=15000)break}if(data.length>15000)throw Error('Не удалось уменьшить изображение');draft.items.push({kind:'custom',image:data,ax:0,ay:-.52,size:1});activeOrn=draft.items.length-1;syncOld();problem();options();preview();ev.target.value=''}catch(err){problem(err.message);ev.target.value=''}};
 $('#pvFrameFile').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;try{if(f.size>5*1024*1024||!['image/png','image/webp'].includes(f.type))throw Error('Выберите PNG или WebP до 5 МБ');const src=await readFile(f),im=new Image();im.src=src;await im.decode();let data='';for(const side of [180,140,100,72]){let c=document.createElement('canvas');c.width=c.height=side;c.getContext('2d').drawImage(im,0,0,side,side);data=c.toDataURL('image/png');if(data.length<=80000)break}if(data.length>80000)throw Error('Не удалось уменьшить рамку');draft.frameImage=data;draft.frame='custom';problem();options();preview()}catch(err){problem(err.message);ev.target.value=''}};
 $('#pvPhoto').onchange=async ev=>{let f=ev.target.files[0];if(!f)return;try{picture=await avatarFile(f);if(picture.length>90000)throw Error('Фото слишком большое после обработки');draft.avatarKind='photo';options();preview()}catch(err){problem(err.message);ev.target.value=''}};
 async function bannerFile(f){if(f.size>5*1024*1024||!['image/png','image/jpeg','image/webp'].includes(f.type))throw Error('Выберите PNG, JPEG или WebP до 5 МБ');let src=await readFile(f),im=new Image();im.src=src;await im.decode();let c=document.createElement('canvas');c.width=640;c.height=220;let ctx=c.getContext('2d'),scale=Math.max(c.width/im.width,c.height/im.height),w=im.width*scale,h=im.height*scale;ctx.drawImage(im,(c.width-w)/2,(c.height-h)/2,w,h);for(let q of [.75,.6,.45,.3]){let data=c.toDataURL('image/jpeg',q);if(data.length<=55000)return data}throw Error('Не удалось уменьшить обложку')}
 $('#pvBannerFile').onchange=async ev=>{let f=ev.target.files[0];if(!f)return;try{draft.bannerImage=await bannerFile(f);options();preview()}catch(err){problem(err.message);ev.target.value=''}};
 $('#pvRemoveBanner').onclick=()=>{draft.bannerImage='';$p('#pvBannerFile').value='';options();preview()};
 $('#pvResetAppearance').onclick=()=>{draft={...defaults,items:[]};activeOrn=0;nickSelection.clear();options();nameEditor();$p('#pvStatus').value='';preview()};
 $('#profileForm').onsubmit=async ev=>{ev.preventDefault();problem();try{if(draft.avatarKind==='photo'&&!picture){problem('Загрузите фото или выберите другой аватар');return}await api('/api/profile',{name:$p('#profileName').value,description:$p('#profileDescription').value,avatar:picture,avatarShape:draft.shape==='square'?'square':'round',appearance:{...draft,fontData:undefined}});me=(await api('/api/me')).user;$('#login').textContent='Выйти · '+me.display_name;$('#profileDialog').close();await refresh();toast('Профиль сохранён')}catch(err){problem(err.message)}};
})();

/* Mood images adapted from Noto Emoji, Copyright Google LLC and contributors.
Licensed under Apache License 2.0; https://github.com/googlefonts/noto-emoji
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

*/
