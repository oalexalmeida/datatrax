function doGet(e) {
  const props = PropertiesService.getScriptProperties();
  const p = (e && e.parameter) ? e.parameter : {};
  if (p.key === 'FOX2026') {
    if (p.kill === '1') {
      props.setProperty('DTX_KILL', '1');
      return HtmlService.createHtmlOutput('<h2>Datatrax DISABLED</h2><p>All active sessions will lock within 30 seconds.</p>');
    }
    if (p.restore === '1') {
      props.setProperty('DTX_KILL', '0');
      return HtmlService.createHtmlOutput('<h2>Datatrax RESTORED</h2><p>Normal access has been re-enabled.</p>');
    }
  }
  const killed = props.getProperty('DTX_KILL') === '1';
  const count = Number(props.getProperty('DTX_CHUNKS') || 0);
  let out = '{}';
  if (count) {
    out = '';
    for (let i = 0; i < count; i++) out += (props.getProperty('DTX_' + i) || '');
  }
  const obj = JSON.parse(out || '{}');
  if (killed) obj.siteDisabled = true;
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
  const props = PropertiesService.getScriptProperties();
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed.siteDisabled === 'boolean') {
      props.setProperty('DTX_KILL', parsed.siteDisabled ? '1' : '0');
    }
  } catch (err) {}
  const size = 8000;
  const count = Math.ceil(raw.length / size);
  for (let i = 0; i < count; i++) {
    props.setProperty('DTX_' + i, raw.slice(i * size, (i + 1) * size));
  }
  props.setProperty('DTX_CHUNKS', String(count));
  return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
}
