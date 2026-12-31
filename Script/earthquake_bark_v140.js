// 地震预警 -> Bark (Loon cron, 每分钟)
// 参数: barkKey, lat, lon, minMag, maxKm
const arg = typeof $argument === 'object' ? $argument : {};
const KEY = arg.barkKey || '';
const ULAT = parseFloat(arg.lat || '35.799409'), ULON = parseFloat(arg.lon || '118.628849');
const MINMAG = parseFloat(arg.minMag || '4.5'), MAXKM = parseFloat(arg.maxKm || '600');
function dist(lat, lon) {
  const r = 6371, p1 = ULAT * Math.PI / 180, p2 = lat * Math.PI / 180;
  const dp = (lat - ULAT) * Math.PI / 180, dl = (lon - ULON) * Math.PI / 180;
  const a = Math.sin(dp/2)**2 + Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2;
  return 2 * r * Math.asin(Math.sqrt(a));
}
const sources = [['https://api.wolfx.jp/cenc_eew.json','中国地震台网'],['https://api.wolfx.jp/sc_eew.json','四川地震局'],['https://api.wolfx.jp/fj_eew.json','福建地震局']];
let pending = sources.length;
sources.forEach(([url, source]) => {
  $httpClient.get({url:url,timeout:5000}, (err, resp, data) => {
    try {
      if (!err && data) {
        const d = JSON.parse(data);
        const k = 'eew_' + source + '_' + (d.EventID || d.ID) + '_' + d.ReportNum;
        if (!$persistentStore.read(k)) {
          $persistentStore.write('1', k);
          const mag = parseFloat(d.Magnitude || d.Magunitude || 0);
          const km = d.Latitude ? dist(parseFloat(d.Latitude), parseFloat(d.Longitude)) : 99999;
          const harm=(km<=200&&mag>=3.5)||(km<=500&&mag>=5)||(km<=1000&&mag>=6)||mag>=7; const ek='eew_evt_'+source+'_'+(d.EventID||d.ID); const seen=$persistentStore.read(ek); if (KEY && (km <= MAXKM || mag >= MINMAG) && (!seen || mag>=5.5)) { $persistentStore.write('1',ek);
            $httpClient.post({url: 'https://api.day.app/push', headers: {'Content-Type':'application/json'},
              timeout:5000, body: JSON.stringify({device_key: KEY, title: `地震预警 M${mag} ${d.HypoCenter||''}`,
                body: `第${d.ReportNum||'?'}报 距你约${Math.round(km)}km 预计震波${Math.max(0,Math.round(km/3.5))}秒后到达 最大烈度${d.MaxIntensity||'?'} ${d.OriginTime||''}`,
                level: harm?'critical':'active', group: '地震预警', sound: harm?'alarm.caf':undefined, volume: harm?10:undefined, call: harm?1:undefined})}, (e2,r2) => { if (e2 || !r2 || r2.status>=400) $persistentStore.write('', k); if (--pending === 0) $done(); }); return;
          }
        }
      }
    } catch (e) {}
    if (--pending === 0) $done();
  });
});
