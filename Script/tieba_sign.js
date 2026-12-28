// 百度贴吧全吧签到 (Loon)
// http-request 模式: 抓 BDUSS 存本地; cron 模式: 逐吧签到,失败重试1次
const KEY = 'tieba_bduss';
if (typeof $request !== 'undefined' && $request.headers) {
  const cookie = $request.headers['Cookie'] || $request.headers['cookie'] || '';
  const m = cookie.match(/BDUSS=([^;]+)/);
  if (m) {
    const old = $persistentStore.read(KEY);
    if (old !== m[1]) { $persistentStore.write(m[1], KEY); $notification.post('贴吧签到','BDUSS 已更新','明天起自动全吧签到'); }
  }
  $done({});
} else {
  const bduss = $persistentStore.read(KEY);
  if (!bduss) { $notification.post('贴吧签到','还没抓到 BDUSS','打开贴吧 App 逛一下即可'); $done(); }
  else {
    const H = {'Cookie':'BDUSS='+bduss, 'User-Agent':'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15', 'Referer':'https://tieba.baidu.com/'};
    const get = url => new Promise(r => $httpClient.get({url, headers:H, timeout:15}, (e,resp,data)=>r({e,data:data||''})));
    const post = (url,body) => new Promise(r => $httpClient.post({url, headers:Object.assign({'Content-Type':'application/x-www-form-urlencoded'},H), body, timeout:15}, (e,resp,data)=>r({e,data:data||''})));
    const sleep = ms => new Promise(r=>setTimeout(r,ms));
    (async () => {
      try {
        let r = await get('https://tieba.baidu.com/dc/common/tbs');
        const tbs = (JSON.parse(r.data||'{}')).tbs;
        r = await get('https://tieba.baidu.com/mo/q/newmoindex');
        const forums = ((JSON.parse(r.data||'{}')).data||{}).like_forum || [];
        let ok=0, already=0; const fail=[];
        for (const f of forums) {
          if (f.is_sign) { already++; continue; }
          let done=false;
          for (let attempt=0; attempt<2 && !done; attempt++) {
            const s = await post('https://tieba.baidu.com/sign/add', 'ie=utf-8&kw='+encodeURIComponent(f.forum_name)+'&tbs='+tbs);
            try { const j=JSON.parse(s.data); if (j.no===0 || j.no===1101) done=true; } catch(e) {}
            if (!done) await sleep(1500);
          }
          if (done) ok++; else fail.push(f.forum_name);
          await sleep(800);
        }
        $notification.post('贴吧签到', `成功 ${ok} · 已签 ${already} · 失败 ${fail.length}`, fail.length ? '失败: '+fail.join('、') : '全部签完');
      } catch(e) { $notification.post('贴吧签到','脚本出错',String(e)); }
      $done();
    })();
  }
}
