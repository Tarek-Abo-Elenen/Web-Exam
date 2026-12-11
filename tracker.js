/* ============================================================
   تسجيل دخول الطلاب ونتائجهم (بتظهر في صفحة الأدمن)
   لو API_URL موجود في config.js البيانات بتروح لـ Google Sheet،
   ولو فاضي بتتحفظ في المتصفح (localStorage) للتجربة فقط.
   ============================================================ */

const Tracker = (() => {
  const ID_KEY = "quizall-visitor-id";
  const LOCAL_KEY = "quizall-local-data";

  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);

  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* التخزين مقفول */ }
  }

  // رقم ثابت لكل جهاز، عشان الزيارة المتكررة ما تتحسبش طالب جديد
  const visitorId = read(ID_KEY) || newId();
  write(ID_KEY, visitorId);

  function localData() {
    try {
      return JSON.parse(read(LOCAL_KEY)) || { visitors: [], attempts: [] };
    } catch (e) {
      return { visitors: [], attempts: [] };
    }
  }

  // نفس منطق ملف backend/Code.gs لكن على المتصفح
  function saveLocal(event) {
    const data = localData();
    const now = new Date().toISOString();
    const mine = data.visitors.filter((v) => v.visitorId === event.visitorId);
    let row = mine.find((v) => v.name === event.name);

    if (!row && !event.name) row = mine[0];
    if (!row) {
      row = mine.find((v) => !v.name); // زائر كتب اسمه بعد ما دخل
      if (row) row.name = event.name;
    }
    if (!row) {
      row = { visitorId: event.visitorId, name: event.name, firstSeen: now };
      data.visitors.push(row);
    }
    row.lastSeen = now;

    if (event.attempt) {
      const attempt = { ...event.attempt, visitorId: event.visitorId, name: event.name, updatedAt: now };
      const i = data.attempts.findIndex((a) => a.attemptId === attempt.attemptId);
      if (i < 0) data.attempts.push(attempt);
      else data.attempts[i] = attempt;
    }
    write(LOCAL_KEY, JSON.stringify(data));
  }

  // الإرسال بالترتيب، عشان الرد القديم ما يغطيش على الأحدث
  let queue = Promise.resolve();

  function send(name, attempt) {
    const event = { action: "track", visitorId, name: name || "", attempt: attempt || null };
    if (!APP_CONFIG.API_URL) return saveLocal(event);

    const body = JSON.stringify(event);
    queue = queue
      .then(() => fetch(APP_CONFIG.API_URL, { method: "POST", body, keepalive: true }))
      .catch((error) => console.warn("تعذر تسجيل البيانات", error));
  }

  function clearLocal() {
    try { localStorage.removeItem(LOCAL_KEY); } catch (e) { /* التخزين مقفول */ }
  }

  return { send, newId, localData, clearLocal };
})();
