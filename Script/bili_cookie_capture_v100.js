// B站 Cookie 抓取 v1.0.0 (Loon)
// http-request: 从网页版请求 Cookie 头提取 SESSDATA/bili_jct/DedeUserID 存本地
// 只匹配 m/www/passport.bilibili.com,避免抓到 B站 App 主号
const KEY = 'bilibili_cookie';
const ARG = typeof $argument === 'object' ? $argument : {};
const notifyCapture = ARG.captureNotify !== false && ARG.captureNotify !== 'false';
if (typeof $request !== 'undefined' && $request.headers) {
  const cookie = $request.headers['Cookie'] || $request.headers['cookie'] || '';
  const pick = (name) => {
    const m = cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
    return m ? m[1] : '';
  };
  const sess = pick('SESSDATA'), jct = pick('bili_jct'), uid = pick('DedeUserID');
  if (sess && jct) {
    const parts = ['SESSDATA=' + sess, 'bili_jct=' + jct];
    if (uid) parts.push('DedeUserID=' + uid);
    const val = parts.join('; ');
    const old = $persistentStore.read(KEY);
    if (old !== val) {
      $persistentStore.write(val, KEY);
      if (notifyCapture) $notification.post('B站 Cookie 抓取', '登录态已更新', '长度 ' + val.length + ' · SESSDATA 有 · bili_jct 有 · DedeUserID ' + (uid ? '有' : '无') + ' · BoxJs 里可查看');
    }
  }
  $done({});
} else {
  const stored = $persistentStore.read(KEY) || '';
  $notification.post('B站 Cookie 抓取', stored ? '已存登录态' : '还没抓到', stored ? ('长度 ' + stored.length + ' · BoxJs 里可查看') : '用手机浏览器打开 m.bilibili.com 刷一下');
  $done();
}
