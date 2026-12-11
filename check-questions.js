// يتأكد من كل الأسئلة: يشغّل كود كل اختيار ويقارن ناتجه بالناتج المطلوب.
// التشغيل:  node check-questions.js
const fs = require("fs");
eval(["questions-lessons.js", "questions-mixed.js", "questions.js"].map((f) => fs.readFileSync(__dirname + "/" + f, "utf8")).join("\n") + ";globalThis.QUESTIONS = QUESTIONS;");

function run(source) {
  const lines = [];
  const fakeConsole = { log: (...args) => lines.push(args.map(String).join(" ")) };
  try {
    new Function("console", source)(fakeConsole);
  } catch (error) {
    return null; // الكود فيه خطأ
  }
  return lines.join("\n");
}

let problems = 0;
for (const [level, questions] of Object.entries(QUESTIONS)) {
  questions.forEach((q, n) => {
    if (!q.codeOptions || q.output === undefined) return;
    const results = q.options.map((opt) => {
      const program = q.code && q.code.includes("______")
        ? q.code.replace("______", opt.trim())
        : (q.code || "") + "\n" + opt.trim();
      return run(program);
    });
    const matches = results.map((r, i) => (r === q.output ? i : -1)).filter((i) => i >= 0);
    const ok = matches.length === 1 && matches[0] === q.answer && q.options.length === 4;
    if (!ok) {
      problems++;
      console.log(`✘ ${level} #${n + 1}: answer=${q.answer} matches=${JSON.stringify(matches)}`, results);
    }
  });
}
console.log(problems ? `\n${problems} مشكلة` : "✔ كل الأسئلة سليمة: اختيار واحد فقط يطبع الناتج المطلوب.");
for (const [k, v] of Object.entries(QUESTIONS)) console.log(k, v.length, v.map((q) => q.answer).join(""));
