'use strict';
const ORIGIN='https://belkapixel12-afk.github.io';
const UPSTREAM='https://palitra-tracks-preview.webbridge-test-5bdc94c7.workers.dev';
const allowed=new Set(['/api/health','/api/me','/api/reviews','/api/reaction','/api/profile','/api/logout','/api/pages/exchange','/api/pages/login/start','/api/pages/login/complete']);
exports.handler=async e=>{
 const headers=Object.fromEntries(Object.entries(e.headers||{}).map(([k,v])=>[k.toLowerCase(),v]));
 const common={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Vary':'Origin'};
 if(headers.origin===ORIGIN)Object.assign(common,{'Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, X-Track-Palette-Session','Access-Control-Max-Age':'600'});
 if(e.httpMethod==='OPTIONS')return {statusCode:headers.origin===ORIGIN?204:403,headers:common,body:''};
 if(e.httpMethod==='POST'&&headers.origin!==ORIGIN)return {statusCode:403,headers:common,body:JSON.stringify({error:'Недопустимый источник'})};
 const path=e.queryStringParameters?.route;
 if(!allowed.has(path)||!['GET','POST'].includes(e.httpMethod))return {statusCode:400,headers:common,body:JSON.stringify({error:'Недопустимый маршрут'})};
 let body=e.isBase64Encoded?Buffer.from(e.body||'','base64'):e.body||'';
 if(body.length>150000)return {statusCode:413,headers:common,body:JSON.stringify({error:'Слишком большой запрос'})};
 let h={'Origin':ORIGIN};if(headers['x-track-palette-session']&&/^[A-Za-z0-9_-]{43}$/.test(headers['x-track-palette-session']))h.Authorization='Bearer '+headers['x-track-palette-session'];if(e.httpMethod==='POST')h['Content-Type']='application/json';
 try{let r=await fetch(UPSTREAM+path,{method:e.httpMethod,headers:h,...(e.httpMethod==='POST'?{body}:{}),redirect:'error',signal:AbortSignal.timeout(8000)});return {statusCode:r.status,headers:common,body:await r.text()}}catch{return {statusCode:502,headers:common,body:JSON.stringify({error:'Не удалось связаться с базой'})}}
};
