const MAYIM_INBOX = 'tib778877@gmail.com';
const MAYIM_SERVICES = { 'ac-cleaning': 'AC cleaning', 'solar-boilers': 'Solar water heaters' };

function doPost(e) {
  const result = (body) => ContentService.createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
  let data;
  try {
    const contents = e.postData.contents;
    if (contents.length > 5200) return result({ accepted: false });
    data = JSON.parse(contents);
  } catch (_) { return result({ accepted: false }); }
  if (!data || typeof data !== 'object' || data.site !== 'mayim-consultant-v1' || data.website ||
      !Object.prototype.hasOwnProperty.call(MAYIM_SERVICES, data.service) ||
      !['he', 'ru', 'en', 'fr'].includes(data.language) || data.consent !== true ||
      typeof data.id !== 'string' || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(data.id)) {
    return result({ accepted: false });
  }
  const read = (key, max) => typeof data[key] === 'string' ? data[key].trim().slice(0, max) : '';
  const name = read('name', 100), city = read('city', 100), details = read('details', 1600);
  const phone = read('phone', 32), email = read('email', 254);
  const phoneDigits = phone.replace(/\D/g, '');
  if ((!phone && !email) || (phone && (!/^\+?[\d() .-]+$/.test(phone) || !/^\d{7,15}$/.test(phoneDigits))) ||
      (email && !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email))) {
    return result({ accepted: false });
  }
  const hash = (str) => Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, str));
  const ref = 'MVS-' + data.id.replace(/-/g, '').slice(0, 12).toUpperCase();
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return result({ accepted: false });
  try {
    const cache = CacheService.getScriptCache();
    const duplicateKey = 'id:' + hash(JSON.stringify([data.id, data.service, data.language, name, city, phone, email, details]));
    if (cache.get(duplicateKey)) return result({ accepted: true, ref });
    const contactKey = 'contact:' + hash(phoneDigits || email.toLowerCase());
    const hourKey = 'hour:' + Math.floor(Date.now() / 3600000);
    const count = Number(cache.get(hourKey) || 0);
    if (cache.get(contactKey) || count >= 15 || MailApp.getRemainingDailyQuota() < 1) {
      return result({ accepted: false });
    }
    const service = MAYIM_SERVICES[data.service];
    MailApp.sendEmail({
      to: MAYIM_INBOX, name: 'Mayim VeShemesh', subject: '[Mayim] ' + service + ' - ' + ref,
      body: [service + ' (' + data.language + ')', 'Reference: ' + ref, '',
        'Name: ' + name, 'City: ' + city, 'Phone: ' + phone, 'Email: ' + email, '',
        'Request:', details || '(No additional details)'].join('\n'),
    });
    cache.put(duplicateKey, '1', 21600);
    cache.put(contactKey, '1', 45);
    cache.put(hourKey, String(count + 1), 3600);
    return result({ accepted: true, ref });
  } catch (_) { return result({ accepted: false }); }
  finally { lock.releaseLock(); }
}
