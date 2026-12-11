/* ============================================================
   منطق الاختبار (الأسئلة نفسها في ملف questions.js)
   الأقسام:
   1) إعدادات ثابتة
   2) تلوين الكود وعرض النصوص (Syntax highlighting)
   3) حالة الاختبار (State)
   4) التنقل بين الشاشات
   5) عرض السؤال والإجابة
   6) شاشة النتيجة
   7) ربط الأزرار
   ============================================================ */

/* ───────── 1) إعدادات ثابتة ───────── */

const LEVEL_LABELS = {
  lessons_easy: "📚 على الدروس • 🌱 المستوى السهل",
  lessons_medium: "📚 على الدروس • ⚡ المستوى المتوسط",
  lessons_hard: "📚 على الدروس • 🏆 المستوى المتقدم",
  mixed_easy: "🧩 مجمعة • 🌱 المستوى السهل",
  mixed_medium: "🧩 مجمعة • ⚡ المستوى المتوسط",
  mixed_hard: "🧩 مجمعة • 🏆 المستوى المتقدم",
};

const OPTION_LETTERS = ["أ", "ب", "ج", "د"];

// رسائل النتيجة حسب النسبة (من الأعلى للأقل)
const VERDICTS = [
  { min: 85, icon: "🏆", text: "ممتاز! مستواك قوي جدًا، كمل بنفس الاجتهاد 💪" },
  { min: 70, icon: "🌟", text: "جيد جدًا! عندك فهم كويس، وراجع الأخطاء البسيطة." },
  { min: 50, icon: "📘", text: "مستواك جيد، محتاج شوية تدريب ومراجعة." },
  { min: 0, icon: "💡", text: "محتاج تراجع شرح المستوى وتحاول مرة تانية. كل محاولة هتفرق!" },
];

/* ───────── 2) تلوين الكود وعرض النصوص ───────── */

// كل مجموعة في الـ regex ليها اسم (class) بنفس الترتيب في القائمة اللي تحتها
const TOKEN_REGEX = new RegExp(
  [
    "(\\/\\/.*)", // 1 تعليق
    "(\"(?:[^\"\\\\]|\\\\.)*\"|'(?:[^'\\\\]|\\\\.)*')", // 2 نص
    "\\b(let|const|var|if|else|for|while|function|return|typeof)\\b", // 3 كلمات محجوزة
    "\\b(true|false|null)\\b", // 4 قيم منطقية
    "\\b(\\d+(?:\\.\\d+)?)\\b", // 5 أرقام
    "\\b(console|Math|Number|String)\\b", // 6 كائنات جاهزة
    "(===|!==|==|!=|>=|<=|&&|\\|\\||\\+\\+|--|\\+=|-=|\\*=|[+\\-*/%=<>!])", // 7 عمليات
    "\\b([A-Za-z_]\\w*)(?=\\()", // 8 اسم دالة
    "(?<=\\.)([A-Za-z_]\\w*)", // 9 خاصية (مثل length)
  ].join("|"),
  "g"
);
const TOKEN_CLASSES = ["comment", "str", "kw", "bool", "num", "obj", "op", "fn", "prop"];

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// يحوّل كود JavaScript إلى HTML ملوّن
function highlight(source) {
  let html = "";
  let last = 0;
  for (const match of source.matchAll(TOKEN_REGEX)) {
    html += escapeHtml(source.slice(last, match.index));
    const group = match.findIndex((value, i) => i > 0 && value !== undefined);
    html += `<span class="${TOKEN_CLASSES[group - 1]}">${escapeHtml(match[0])}</span>`;
    last = match.index + match[0].length;
  }
  return html + escapeHtml(source.slice(last));
}

// كود صغير داخل الجملة: <code> ملوّن ومتجه من الشمال لليمين
function createInlineCode(source) {
  const code = document.createElement("code");
  code.className = "inline-code";
  code.dir = "ltr";
  code.innerHTML = highlight(source);
  return code;
}

// يكتب النص داخل العنصر، وأي جزء بين ` ` يتحول لكود ملوّن
function setRichText(element, text) {
  element.replaceChildren();
  text.split("`").forEach((part, i) => {
    if (!part) return;
    const isCode = i % 2 === 1;
    element.append(isCode ? createInlineCode(part) : part);
  });
}

// هل النص كله كود واحد؟ (مثل "`15`")
function isCodeOnly(text) {
  return /^`[^`]+`$/.test(text);
}

// اختيار عبارة عن كود (سطر أو أكتر): يظهر في قالب كود ملوّن
function createCodeOption(source) {
  const code = document.createElement("code");
  code.className = "inline-code code-option";
  code.dir = "ltr";
  code.innerHTML = highlight(source.trim());
  return code;
}

// يخلط ترتيب الاختيارات (ويحدّث رقم الإجابة الصحيحة) عشان الطالب ما يحفظش مكان الإجابة
function shuffleOptions(question) {
  const order = question.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    ...question,
    options: order.map((i) => question.options[i]),
    answer: order.indexOf(question.answer),
  };
}

/* ───────── 3) حالة الاختبار ───────── */

const state = {
  studentName: "",
  level: "",
  questions: [],
  index: 0,
  answers: [], // إجابة كل سؤال (null = لسه ما اتجاوبش)
  attemptId: "",
};

const $ = (id) => document.getElementById(id);
const screens = {
  welcome: $("welcome"),
  levels: $("levels"),
  quiz: $("quiz"),
  result: $("result"),
};

/* ───────── 4) التنقل بين الشاشات ───────── */

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.add("hidden"));
  screens[name].classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startLevel(level) {
  state.level = level;
  state.questions = QUESTIONS[level].map(shuffleOptions);
  state.index = 0;
  state.answers = state.questions.map(() => null);
  state.attemptId = Tracker.newId();

  $("studentLabel").textContent = state.studentName;
  $("levelTitle").textContent = LEVEL_LABELS[level];
  showScreen("quiz");
  renderQuestion();
}

/* ───────── 5) عرض السؤال والإجابة ───────── */

function renderQuestion() {
  const question = state.questions[state.index];
  const total = state.questions.length;
  const number = state.index + 1;
  const chosen = state.answers[state.index];
  const percent = (answeredCount() / total) * 100;

  $("counter").textContent = `السؤال ${number} من ${total}`;
  $("pct").textContent = `جاوبت ${answeredCount()} من ${total}`;
  $("bar").style.width = `${percent}%`;
  $("qnum").textContent = `سؤال ${number}`;
  setRichText($("question"), question.text);

  renderCodeBlock(question.code);
  renderExpectedOutput(question.output);
  renderOptions(question);

  const feedback = $("feedback");
  feedback.className = "feedback hidden";
  feedback.replaceChildren();

  // لو السؤال متجاوب قبل كده نعرض إجابته وشرحها
  if (chosen !== null) {
    markOptions(chosen, question.answer);
    showFeedback(question, chosen === question.answer);
  }

  $("prev").disabled = number === 1;
  $("next").disabled = number === total;
  renderQuestionMap();
}

function answeredCount() {
  return state.answers.filter((answer) => answer !== null).length;
}

function correctCount() {
  return state.answers.filter((answer, i) => answer === state.questions[i].answer).length;
}

// أرقام الأسئلة: اضغط على أي رقم تروح له
function renderQuestionMap() {
  const map = $("qmap");
  map.replaceChildren();
  state.questions.forEach((question, i) => {
    const button = document.createElement("button");
    const answer = state.answers[i];
    button.textContent = i + 1;
    if (answer !== null) button.classList.add(answer === question.answer ? "correct" : "wrong");
    if (i === state.index) button.classList.add("current");
    button.addEventListener("click", () => goTo(i));
    map.appendChild(button);
  });
}

function goTo(index) {
  if (index < 0 || index >= state.questions.length) return;
  state.index = index;
  renderQuestion();
}

// يبعت حالة المحاولة الحالية لصفحة الأدمن
function saveAttempt(finished) {
  Tracker.send(state.studentName, {
    attemptId: state.attemptId,
    level: state.level,
    answered: answeredCount(),
    total: state.questions.length,
    correct: correctCount(),
    finished,
  });
}

function renderCodeBlock(code) {
  const block = $("code");
  const hasCode = Boolean(code && code.trim());
  block.classList.toggle("hidden", !hasCode);
  block.innerHTML = hasCode ? highlight(code.trim()) : "";
}

// صندوق "الناتج المطلوب" (للأسئلة اللي بتطلب برنامج يطبع ناتج معين)
function renderExpectedOutput(output) {
  const box = $("expected");
  const hasOutput = output !== undefined && output !== "";
  box.classList.toggle("hidden", !hasOutput);
  box.querySelector("pre").textContent = hasOutput ? output : "";
}

function renderOptions(question) {
  const box = $("options");
  box.replaceChildren();

  // لو في اختيار من أكتر من سطر نعرض الاختيارات تحت بعض بدل عمودين
  box.classList.toggle("stacked", question.options.some((text) => text.includes("\n")));

  question.options.forEach((optionText, i) => {
    const button = document.createElement("button");
    button.className = "option";
    if (question.codeOptions || isCodeOnly(optionText)) button.classList.add("code-only");

    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = OPTION_LETTERS[i];

    const text = document.createElement("span");
    text.className = "option-text";
    if (question.codeOptions) text.append(createCodeOption(optionText));
    else setRichText(text, optionText);

    button.append(letter, text);
    button.addEventListener("click", () => submitAnswer(i));
    box.appendChild(button);
  });
}

function submitAnswer(chosen) {
  if (state.answers[state.index] !== null) return;
  state.answers[state.index] = chosen;
  renderQuestion();
  saveAttempt(false);
}

function markOptions(chosen, correct) {
  document.querySelectorAll(".option").forEach((button, i) => {
    button.disabled = true;
    if (i === correct) button.classList.add("correct");
    else if (i === chosen) button.classList.add("wrong");
  });
}

function showFeedback(question, isCorrect) {
  const feedback = $("feedback");
  feedback.className = `feedback ${isCorrect ? "good" : "bad"}`;
  feedback.replaceChildren();

  const title = document.createElement("div");
  title.textContent = isCorrect ? "✔ إجابة صحيحة! برافو عليك." : "✘ إجابة غير صحيحة. الإجابة الصحيحة:";
  feedback.appendChild(title);

  if (!isCorrect) {
    const line = document.createElement("div");
    line.className = "answer-line";
    const letter = document.createElement("span");
    letter.textContent = `${OPTION_LETTERS[question.answer]}.`;
    const answerText = document.createElement("span");
    if (question.codeOptions) answerText.append(createCodeOption(question.options[question.answer]));
    else setRichText(answerText, question.options[question.answer]);
    line.append(letter, answerText);
    feedback.appendChild(line);
  }

  const explanation = document.createElement("div");
  explanation.className = "feedback-explanation";
  setRichText(explanation, question.explain);
  feedback.appendChild(explanation);
}

function finishQuiz() {
  const left = state.questions.length - answeredCount();
  if (left && !confirm(`لسه فيه ${left} سؤال من غير إجابة. تنهي الاختبار؟`)) return;
  if (answeredCount()) saveAttempt(true);
  showResult();
}

/* ───────── 6) شاشة النتيجة ───────── */

function showResult() {
  const total = state.questions.length;
  const score = correctCount();
  const wrong = answeredCount() - score;
  const percent = Math.round((score / total) * 100);
  const verdict = VERDICTS.find((v) => percent >= v.min);

  $("resultIcon").textContent = verdict.icon;
  $("resultTitle").textContent = `أحسنت يا ${state.studentName}!`;
  $("resultText").textContent = `خلصت ${LEVEL_LABELS[state.level]}`;
  $("score").textContent = `${percent}%`;
  document.querySelector(".score").style.setProperty("--score", `${percent}%`);
  $("correct").textContent = score;
  $("skipped").textContent = total - answeredCount();
  $("wrong").textContent = wrong;
  $("total").textContent = total;
  $("verdict").textContent = verdict.text;

  showScreen("result");
}

/* ───────── 7) ربط الأزرار ───────── */

$("nameForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("studentName").value.trim();
  if (!name) return;
  state.studentName = name;
  $("hello").textContent = name;
  Tracker.send(name);
  showScreen("levels");
});

document.querySelectorAll(".level").forEach((button) => {
  button.addEventListener("click", () => startLevel(button.dataset.level));
});

$("next").addEventListener("click", () => goTo(state.index + 1));
$("prev").addEventListener("click", () => goTo(state.index - 1));
$("finish").addEventListener("click", finishQuiz);
$("back").addEventListener("click", () => showScreen("levels"));
$("retry").addEventListener("click", () => startLevel(state.level));
$("another").addEventListener("click", () => showScreen("levels"));

Tracker.send(""); // تسجيل دخول الموقع
