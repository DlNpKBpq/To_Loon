// FlowerCloud 订阅开关自动打开 (Loon cron)
// 参数: email, password, productId
const arg = typeof $argument === 'object' ? $argument : {};
const BASE = 'https://api-flowercloud.com';
const PID = arg.productId || '237126';
let cookie = '';
function req(opts) {
  return new Promise(resolve => {
    $httpClient[opts.method || 'get']({url: opts.url, headers: Object.assign({'User-Agent':'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15', 'Cookie': cookie}, opts.headers||{}), body: opts.body, timeout: 20000}, (err, resp, data) => {
      if (resp && resp.headers) {
        const sc = resp.headers['Set-Cookie'] || resp.headers['set-cookie'];
        if (sc) cookie = (Array.isArray(sc) ? sc : [sc]).map(c => c.split(';')[0]).join('; ');
      }
      resolve({err, resp, data: data || ''});
    });
  });
}
(async () => {
  try {
    let r = await req({url: BASE + '/clientarea.php'});
    const token = (r.data.match(/name="token" value="([^"]+)"/) || [])[1] || '';
    r = await req({method:'post', url: BASE + '/dologin.php', headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body: 'token=' + encodeURIComponent(token) + '&username=' + encodeURIComponent(arg.email||'') + '&password=' + encodeURIComponent(arg.password||'')});
    r = await req({url: BASE + '/clientarea.php?action=productdetails&id=' + PID});
    if (r.data.includes('订阅更新开关已打开') || r.data.includes('关闭订阅更新开关')) {
      $notification.post('FlowerCloud', '订阅开关已是打开状态', '');
    } else {
      const m = r.data.match(/href="([^"]*subscri[^"]*)"/i) || r.data.match(/action="([^"]+)"/);
      const formToken = (r.data.match(/name="token" value="([^"]+)"/) || [])[1] || token;
      // WHMCS 模块按钮通常 POST modop=custom&a=<action>
      const act = (r.data.match(/modop=custom&(?:amp;)?a=([A-Za-z0-9_]+)/) || [])[1];
      if (act) {
        r = await req({method:'post', url: BASE + '/clientarea.php?action=productdetails&id=' + PID,
          headers:{'Content-Type':'application/x-www-form-urlencoded'},
          body: 'token=' + encodeURIComponent(formToken) + '&modop=custom&a=' + act});
      }
      r = await req({url: BASE + '/clientarea.php?action=productdetails&id=' + PID});
      const ok = r.data.includes('已打开') || r.data.includes('关闭订阅更新开关');
      $notification.post('FlowerCloud', ok ? '订阅开关已打开' : '开关打开可能失败', ok ? 'Sub-Store 将在窗口内同步' : '请手动检查面板');
    }
  } catch (e) {
    $notification.post('FlowerCloud', '脚本出错', String(e));
  }
  $done();
})();
