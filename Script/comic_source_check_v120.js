// 漫画源域名健康检查 (Loon cron, 每日)
// 检测常用漫画源主域名是否可达,失效时通知
const sites = [
  ['ehentai','e-hentai.org'],['exhentai','exhentai.org'],['nhentai','nhentai.net'],
  ['hitomi','hitomi.la'],['MangaDex','mangadex.org'],['拷贝漫画','www.copymanga.site'],
  ['禁漫天堂','18comic.vip'],['hanime1','hanime1.me'],['Picacg','picacomic.com'],
  ['Komiic','komiic.com'],['MYCOMIC','mycomic.com'],['jcomic','jcomic.net'],
  ['漫画柜','manhuagui.com'],['紳士漫畫','wnacg.com'],['H-Comic','h-comic.com']
];
let pending = sites.length; const bad = [];
sites.forEach(([name, host]) => {
  $httpClient.head({url: 'https://' + host + '/', timeout: 10000}, (err, resp) => {
    if (err || !resp || resp.status >= 400 && resp.status !== 405) bad.push(name + '(' + host + ')');
    if (--pending === 0) {
      if (bad.length) $notification.post('漫画源检查', bad.length + ' 个源可能失效', bad.join(', '));
      $done();
    }
  });
});
