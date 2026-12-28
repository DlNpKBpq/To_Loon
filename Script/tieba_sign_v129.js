function md5cycle(x,k){var a=x[0],b=x[1],c=x[2],d=x[3];a=ff(a,b,c,d,k[0],7,-680876936);d=ff(d,a,b,c,k[1],12,-389564586);c=ff(c,d,a,b,k[2],17,606105819);b=ff(b,c,d,a,k[3],22,-1044525330);a=ff(a,b,c,d,k[4],7,-176418897);d=ff(d,a,b,c,k[5],12,1200080426);c=ff(c,d,a,b,k[6],17,-1473231341);b=ff(b,c,d,a,k[7],22,-45705983);a=ff(a,b,c,d,k[8],7,1770035416);d=ff(d,a,b,c,k[9],12,-1958414417);c=ff(c,d,a,b,k[10],17,-42063);b=ff(b,c,d,a,k[11],22,-1990404162);a=ff(a,b,c,d,k[12],7,1804603682);d=ff(d,a,b,c,k[13],12,-40341101);c=ff(c,d,a,b,k[14],17,-1502002290);b=ff(b,c,d,a,k[15],22,1236535329);a=gg(a,b,c,d,k[1],5,-165796510);d=gg(d,a,b,c,k[6],9,-1069501632);c=gg(c,d,a,b,k[11],14,643717713);b=gg(b,c,d,a,k[0],20,-373897302);a=gg(a,b,c,d,k[5],5,-701558691);d=gg(d,a,b,c,k[10],9,38016083);c=gg(c,d,a,b,k[15],14,-660478335);b=gg(b,c,d,a,k[4],20,-405537848);a=gg(a,b,c,d,k[9],5,568446438);d=gg(d,a,b,c,k[14],9,-1019803690);c=gg(c,d,a,b,k[3],14,-187363961);b=gg(b,c,d,a,k[8],20,1163531501);a=gg(a,b,c,d,k[13],5,-1444681467);d=gg(d,a,b,c,k[2],9,-51403784);c=gg(c,d,a,b,k[7],14,1735328473);b=gg(b,c,d,a,k[12],20,-1926607734);a=hh(a,b,c,d,k[5],4,-378558);d=hh(d,a,b,c,k[8],11,-2022574463);c=hh(c,d,a,b,k[11],16,1839030562);b=hh(b,c,d,a,k[14],23,-35309556);a=hh(a,b,c,d,k[1],4,-1530992060);d=hh(d,a,b,c,k[4],11,1272893353);c=hh(c,d,a,b,k[7],16,-155497632);b=hh(b,c,d,a,k[10],23,-1094730640);a=hh(a,b,c,d,k[13],4,681279174);d=hh(d,a,b,c,k[0],11,-358537222);c=hh(c,d,a,b,k[3],16,-722521979);b=hh(b,c,d,a,k[6],23,76029189);a=hh(a,b,c,d,k[9],4,-640364487);d=hh(d,a,b,c,k[12],11,-421815835);c=hh(c,d,a,b,k[15],16,530742520);b=hh(b,c,d,a,k[2],23,-995338651);a=ii(a,b,c,d,k[0],6,-198630844);d=ii(d,a,b,c,k[7],10,1126891415);c=ii(c,d,a,b,k[14],15,-1416354905);b=ii(b,c,d,a,k[5],21,-57434055);a=ii(a,b,c,d,k[12],6,1700485571);d=ii(d,a,b,c,k[3],10,-1894986606);c=ii(c,d,a,b,k[10],15,-1051523);b=ii(b,c,d,a,k[1],21,-2054922799);a=ii(a,b,c,d,k[8],6,1873313359);d=ii(d,a,b,c,k[15],10,-30611744);c=ii(c,d,a,b,k[6],15,-1560198380);b=ii(b,c,d,a,k[13],21,1309151649);a=ii(a,b,c,d,k[4],6,-145523070);d=ii(d,a,b,c,k[11],10,-1120210379);c=ii(c,d,a,b,k[2],15,718787259);b=ii(b,c,d,a,k[9],21,-343485551);x[0]=add32(a,x[0]);x[1]=add32(b,x[1]);x[2]=add32(c,x[2]);x[3]=add32(d,x[3])}
function cmn(q,a,b,x,s,t){a=add32(add32(a,q),add32(x,t));return add32((a<<s)|(a>>>(32-s)),b)}
function ff(a,b,c,d,x,s,t){return cmn((b&c)|(~b&d),a,b,x,s,t)}
function gg(a,b,c,d,x,s,t){return cmn((b&d)|(c&~d),a,b,x,s,t)}
function hh(a,b,c,d,x,s,t){return cmn(b^c^d,a,b,x,s,t)}
function ii(a,b,c,d,x,s,t){return cmn(c^(b|~d),a,b,x,s,t)}
function md51(s){var txt='';var n=s.length;var state=[1732584193,-271733879,-1732584194,271733878];var i;for(i=64;i<=s.length;i+=64){md5cycle(state,md5blk(s.substring(i-64,i)))}s=s.substring(i-64);var tail=new Array(16).fill(0);for(i=0;i<s.length;i++)tail[i>>2]|=s.charCodeAt(i)<<((i%4)<<3);tail[i>>2]|=0x80<<((i%4)<<3);if(i>55){md5cycle(state,tail);tail=new Array(16).fill(0)}tail[14]=n*8;md5cycle(state,tail);return state}
function md5blk(s){var md5blks=[];for(var i=0;i<64;i+=4){md5blks[i>>2]=s.charCodeAt(i)+(s.charCodeAt(i+1)<<8)+(s.charCodeAt(i+2)<<16)+(s.charCodeAt(i+3)<<24)}return md5blks}
function rhex(n){var s='';for(var j=0;j<4;j++)s+=('0'+((n>>(j*8+4))&0x0F).toString(16)).slice(-1)+('0'+((n>>(j*8))&0x0F).toString(16)).slice(-1);return s}
function hex(x){return x.map(rhex).join('')}
function md5(s){return hex(md51(unescape(encodeURIComponent(s))))}
function add32(a,b){return (a+b)&0xFFFFFFFF}

// 百度贴吧全吧签到 (Loon)
// http-request 模式: 抓 BDUSS 存本地; cron 模式: 逐吧签到,失败重试1次
const KEY = 'tieba_cookie';
const ARG = typeof $argument === 'object' ? $argument : {};
const notifyCapture = ARG.captureNotify !== false && ARG.captureNotify !== 'false';
if (typeof $request !== 'undefined' && $request.headers) {
  let cookie = $request.headers['Cookie'] || $request.headers['cookie'] || '';
  let full = cookie;
  if (!/BDUSS=/.test(full)) {
    const src = ($request.url||'') + '&' + ($request.body||'');
    const bm = src.match(/BDUSS=([^&;]+)/i);
    if (bm) full = 'BDUSS=' + decodeURIComponent(bm[1]);
  }
  if (/BDUSS=/.test(full)) { cookie = full;
    const old = $persistentStore.read(KEY);
    if (old !== cookie && cookie.length >= (old||'').length) { $persistentStore.write(cookie, KEY); if (notifyCapture) $notification.post('贴吧签到','登录态已更新','长度 '+cookie.length+' · BDUSS '+(cookie.includes('BDUSS=')?'有':'无')+' · STOKEN '+(cookie.includes('STOKEN=')?'有':'无')+' · BoxJs 里可查看'); }
  }
  $done({});
} else { console.log('tieba sign start v1.3.3');
  const stored = $persistentStore.read(KEY) || '';
  const bduss = (stored.match(/BDUSS=([^;&]+)/) || [])[1] || '';
  if (!bduss) { $notification.post('贴吧签到','还没抓到 BDUSS','打开贴吧 App 逛一下即可'); $done(); }
  else {
    const post = (url, params) => new Promise(r => {
      const keys = Object.keys(params).sort();
      const raw = keys.map(k => k + '=' + params[k]).join('') + 'tiebaclient!!!';
      params.sign = md5(raw).toUpperCase();
      const body = Object.keys(params).map(k => k + '=' + encodeURIComponent(params[k])).join('&');
      $httpClient.post({url, headers:{'Content-Type':'application/x-www-form-urlencoded','User-Agent':'bdtb for Android 12.20.1.0'}, body}, (e,resp,data)=>r({e,data:data||''}));
    });
    const sleep = ms => new Promise(r=>setTimeout(r,ms));
    const base = {BDUSS: bduss, _client_type:'2', _client_version:'12.20.1.0', from:'tieba'};
    (async () => {
      try {
        let forums = [];
        for (let pn=1; pn<=5; pn++) {
          const r = await post('https://tiebac.baidu.com/c/f/forum/like', Object.assign({}, base, {page_no:String(pn), page_size:'200'}));
          const j = JSON.parse(r.data || '{}');
          const fl = j.forum_list || {};
          const list = [].concat(fl['non-gconforum']||[], fl['gconforum']||[]);
          forums = forums.concat(list);
          if (!list.length) { if (pn===1) $notification.post('贴吧签到调试','forum/like 返回', ('err='+(r.e||'无')+' data='+(r.data||'空')).slice(0,180)); break; }
          if (list.length < 200) break;
        }
        const tbsR = await new Promise(r=>$httpClient.get({url:'https://tieba.baidu.com/dc/common/tbs',headers:{'Cookie':'BDUSS='+bduss}},(e,resp,data)=>r({e,data:data||''})));
        let tbs=''; try{tbs=JSON.parse(tbsR.data).tbs||''}catch(e){}
        if(!tbs){$notification.post('贴吧签到调试','tbs 获取失败',(tbsR.data||tbsR.e||'空').slice(0,160));$done();return;}
        const ms = await new Promise(r=>$httpClient.post({url:'https://tieba.baidu.com/c/c/forum/msign',headers:{'Content-Type':'application/x-www-form-urlencoded','Cookie':'BDUSS='+bduss,'Subapp-Type':'hybrid'},body:'_client_version=12.64.1.1&subapp_type=hybrid'},(e,resp,data)=>r({e,data:data||''})));
        console.log('msign: '+(ms.data||ms.e)); $notification.post('贴吧签到调试','msign 返回 · BDUSS长度 '+bduss.length,(ms.data||ms.e||'空').slice(0,180));
        let ok=0, already=0; const fail=[]; let firstErr='';
        for (const f of forums) {
          if (String(f.is_sign)==='1') { already++; continue; }
          let done=false;
          for (let attempt=0; attempt<3 && !done; attempt++) {
            const pairs=[['BDUSS',bduss],['_client_version','12.64.1.1'],['kw',f.name],['tbs',tbs]];
            const sgn=md5(pairs.map(x=>x[0]+'='+x[1]).join('')+'tiebaclient!!!');
            const s2 = await new Promise(r=>$httpClient.post({url:'https://tiebac.baidu.com/c/c/forum/sign',headers:{'Content-Type':'application/x-www-form-urlencoded','Cookie':'BDUSS='+bduss},body:pairs.map(x=>x[0]+'='+encodeURIComponent(x[1])).join('&')+'&sign='+sgn},(e,resp,data)=>r({e,data:data||''})));
            try { const j=JSON.parse(s2.data); if (String(j.error_code)==='0' || String(j.error_code)==='160002') done=true; else if(!firstErr) firstErr=f.name+': '+(j.error_msg||j.error_code||s2.data.slice(0,80)); } catch(e) { if(!firstErr) firstErr=s2.data.slice(0,80); }
            if (!done) await sleep(3000);
          }
          if (done) ok++; else fail.push(f.name);
          await sleep(800);
        }
        $notification.post('贴吧签到', forums.length ? `成功 ${ok} · 已签 ${already} · 失败 ${fail.length}` : '没拉到关注的吧', fail.length ? ('失败: '+fail.join('、')+(firstErr?' | '+firstErr:'')) : (forums.length?'全部签完':'BDUSS 可能失效'));
      } catch(e) { $notification.post('贴吧签到','脚本出错',String(e)); }
      $done();
    })();
  }
}
