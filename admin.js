/* ============================================================
   لوحة الأدمن: تسجيل الدخول، الإحصائيات، وجدول الطلاب
   ============================================================ */

const LEVELS = ["lessons_easy", "lessons_medium", "lessons_hard", "mixed_easy", "mixed_medium", "mixed_hard"];

// بصمة اسم الدخول (لوضع التجربة فقط). في الوضع الحقيقي السيرفر هو اللي بيتأكد.
const LOCAL_ADMIN_HASH = "3b1e3e44";

const $ = (id) => document.getElementById(id);
let adminName = "";
let students = [];

function hash(text) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  return h.toString(16);
}

async function loadData() {
  if (!APP_CONFIG.API_URL) {
    if (hash(adminName) !== LOCAL_ADMIN_HASH) throw new Error("اسم الدخول غير صحيح");
    return Tracker.localData();
  }
  const response = await fetch(APP_CONFIG.API_URL, {
    method: "POST",
    body: JSON.stringify({ action: "admin", adminName }),
  });
  const data = await response.json();
  if (!data.ok) throw new Error(data.error);
  return data;
}

// يجمع الزيارات والمحاولات في صف واحد لكل طالب
function buildStudents({ visitors, attempts }) {
  return visitors
    .map((visitor) => {
      const mine = attempts.filter(
        (a) => a.visitorId === visitor.visitorId && String(a.name) === String(visitor.name) && Number(a.answered) > 0
      );
      const levels = {};
      LEVELS.forEach((level) => {
        const list = mine.filter((a) => a.level === level);
        if (!list.length) return;
        const finished = list.filter((a) => String(a.finished).toLowerCase() === "true");
        const pool = finished.length ? finished : list;
        const best = pool.reduce((top, a) => (Number(a.correct) > Number(top.correct) ? a : top));
        levels[level] = { best, count: list.length, finished: finished.length > 0 };
      });
      return { ...visitor, levels, solved: mine.length > 0 };
    })
    .sort((a, b) => String(b.lastSeen).localeCompare(String(a.lastSeen)));
}

function cell(row, text, className) {
  const td = row.insertCell();
  if (text !== undefined) td.textContent = text;
  if (className) td.className = className;
  return td;
}

function addLine(td, text, tag = "div") {
  const element = document.createElement(tag);
  element.textContent = text;
  td.appendChild(element);
}

function renderTable() {
  const query = $("search").value.trim().toLowerCase();
  const filter = $("filter").value;
  const list = students.filter(
    (s) =>
      String(s.name).toLowerCase().includes(query) &&
      (filter === "all" || (filter === "solved") === s.solved)
  );

  const body = $("rows");
  body.replaceChildren();

  list.forEach((student) => {
    const row = body.insertRow();
    cell(row, student.name || "زائر بدون اسم");
    cell(row, student.solved ? "حلّ أسئلة" : "اتفرج بس", student.solved ? "yes" : "no");

    LEVELS.forEach((level) => {
      const result = student.levels[level];
      const td = cell(row);
      if (!result) return void (td.textContent = "—");
      const { best, count, finished } = result;
      const percent = Math.round((best.correct / best.total) * 100);
      addLine(td, `${best.correct} / ${best.total} (${percent}%)`, "b");
      addLine(td, finished ? `أعلى نتيجة • ${count} محاولة` : `لم ينهِ • جاوب ${best.answered}`, "small");
    });

    cell(row, student.lastSeen ? new Date(student.lastSeen).toLocaleString("ar-EG", { dateStyle: "short", timeStyle: "short" }) : "—");
  });

  $("empty").classList.toggle("hidden", list.length > 0);
}

async function refresh() {
  students = buildStudents(await loadData());
  const solved = students.filter((s) => s.solved).length;
  $("entered").textContent = students.length;
  $("solved").textContent = solved;
  $("watched").textContent = students.length - solved;
  $("updated").textContent = new Date().toLocaleTimeString("ar-EG");
  $("localNote").classList.toggle("hidden", Boolean(APP_CONFIG.API_URL));
  renderTable();
}

$("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  adminName = $("adminName").value.trim();
  $("loginError").textContent = "جاري التحميل...";
  try {
    await refresh();
    $("loginError").textContent = "";
    $("login").classList.add("hidden");
    $("dashboard").classList.remove("hidden");
  } catch (error) {
    $("loginError").textContent = error.message;
  }
});

$("refresh").addEventListener("click", () => refresh().catch((error) => alert(error.message)));
async function clearData() {
  if (!APP_CONFIG.API_URL) return Tracker.clearLocal();
  const response = await fetch(APP_CONFIG.API_URL, {
    method: "POST",
    body: JSON.stringify({ action: "clear", adminName }),
  });
  const data = await response.json();
  if (!data.ok) throw new Error(data.error);
}

$("clear").addEventListener("click", async () => {
  if (!confirm("هيتم مسح كل أسماء الطلاب ونتائجهم. متأكد؟")) return;
  $("clear").disabled = true;
  try {
    await clearData();
    await refresh();
  } catch (error) {
    alert(`تعذر المسح: ${error.message}`);
  } finally {
    $("clear").disabled = false;
  }
});

$("logout").addEventListener("click", () => location.reload());
$("search").addEventListener("input", renderTable);
$("filter").addEventListener("change", renderTable);
