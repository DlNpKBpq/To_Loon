// B站皮肤接口探测 v1.0.0
try {
  var body = $response.body || "";
  var keys = "";
  try { var j = JSON.parse(body); keys = Object.keys(j).join(","); if (j.data) keys += " | data:" + Object.keys(j.data).join(","); } catch(e) { keys = "非JSON len=" + body.length; }
  $notification.post("B站皮肤探测", $request.url.split("?")[0], keys.slice(0,300));
} catch(e) {}
$done({});
