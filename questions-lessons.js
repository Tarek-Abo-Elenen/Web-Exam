const LESSON_QUESTIONS = (() => {
/* بنك الأسئلة. الشكل: q(الناتج المطلوب, الإجابة الصحيحة, غلط1, غلط2, غلط3, الشرح, كود ثابت اختياري)
   الإجابة الصحيحة تتكتب أول واحدة، والموقع بيخلط الترتيب لوحده.
   للتأكد من الإجابات:  node check-questions.js */
function q(output, a, b, c, d, explain, code) {
  const text = code ? "بعد الكود التالي، حدد الاختيار الذي يقوم بإخراج ما يلي:" : "حدد البرنامج الذي يقوم بإخراج ما يلي:";
  return { text, code, output, options: [a, b, c, d], answer: 0, explain, codeOptions: true };
}
const log = (x) => `console.log(${x});`;
// متغيرات ثم if / else
const ie = (vars, cond, yes, no) => `${vars}\nif (${cond}) {\n  console.log("${yes}");\n} else {\n  console.log("${no}");\n}`;
// if / else if / else
const chain = (v, c1, t1, c2, t2, t3, mid = "else if") =>
  `${v}\nif (${c1}) {\n  console.log("${t1}");\n} ${mid} (${c2}) {\n  console.log("${t2}");\n} else {\n  console.log("${t3}");\n}`;

const QUESTIONS = {
  // السهل: الإخراج، الحساب، المتغيرات، if
  easy: [
    q("صباح الخير.", log(`"صباح الخير."`), `Console.log("صباح الخير.");`, `("صباح الخير.");`, `("صباح الخير.")console.log;`, "الأمر هو `console.log` بحروف صغيرة، والنص بين الأقواس وعلامتي تنصيص."),
    q("أهلاً.\nأنا سلمى.", `console.log("أهلاً.");\nconsole.log("أنا سلمى.");`, `console.log("أنا سلمى.");\nconsole.log("أهلاً.");`, `"أهلاً.";\n"أنا سلمى.";`, `console.log("أهلاً." "أنا سلمى.");`, "كل `console.log` تطبع في سطر، بنفس ترتيب الكتابة."),
    q("24", log("6 * 4"), log("6 + 4"), log(`"6 * 4"`), log("6 / 4"), "علامة `*` للضرب، ووضع العملية بين تنصيص يطبعها كنص."),
    q("5", log("20 / 4"), log("20 - 4"), log("20 % 4"), log(`"20" + "4"`), "`/` للقسمة."),
    q("1", log("10 % 3"), log("10 / 3"), log("10 - 3"), log("3 % 10"), "`%` ترجع باقي القسمة."),
    q("105", log(`"10" + "5"`), log("10 + 5"), log("10 * 5"), log(`"5" + "10"`), "جمع نصين يلصقهما ببعض."),
    q("مارس", `let month = "مارس";\nconsole.log(month);`, `let month "مارس";\nconsole.log(month);`, `let month > "مارس";\nconsole.log(month);`, `let month = "مارس";\nconsole.log("month");`, "نعرّف المتغير بـ `=` ونطبعه بدون تنصيص."),
    q("15", log("price + 5"), log(`"price" + 5`), log("price - 5"), log("price"), "`price` قيمتها 10.", `let price = 10;`),
    q("30", `x = 30;\nconsole.log(x);`, `console.log(x);\nx = 30;`, `let x = 30;\nconsole.log(x);`, `x(30);\nconsole.log(x);`, "نغيّر القيمة بـ `=` قبل الطباعة وبدون `let` مرة تانية.", `let x = 20;`),
    q("7", `x = x + 2;\nconsole.log(x);`, `console.log(x);\nx = x + 2;`, `x + 2;\nconsole.log(x);`, `console.log("x + 2");`, "لازم نخزّن الناتج في `x`.", `let x = 5;`),
    q("مرحباً يا عمر", log(`"مرحباً يا " + name`), log(`"مرحباً يا " + "name"`), log(`"مرحباً يا" + name`), log(`name + "مرحباً يا "`), "المسافة جزء من النص، والمتغير بدون تنصيص.", `let name = "عمر";`),
    q("ناجح", ie("let score = 70;", "score >= 50", "ناجح", "راسب"), ie("let score = 70;", "score < 50", "ناجح", "راسب"), ie("let score = 70;", "score == 50", "ناجح", "راسب"), ie("let score = 70;", "score > 70", "ناجح", "راسب"), "`70 >= 50` صحيح."),
    q("فتح القفل.", ie(`let pass = "123";`, `pass == "123"`, "فتح القفل.", "خطأ."), ie(`let pass = "123";`, `pass "123"`, "فتح القفل.", "خطأ."), ie(`let pass = "123";`, `pass != "123"`, "فتح القفل.", "خطأ."), ie(`let pass = "123";`, `pass == "321"`, "فتح القفل.", "خطأ."), "المقارنة بالتساوي تكون `==`."),
    q("زوجي", ie("let n = 8;", "n % 2 == 0", "زوجي", "فردي"), ie("let n = 8;", "n % 2 == 1", "زوجي", "فردي"), ie("let n = 8;", "n / 2 == 0", "زوجي", "فردي"), ie("let n = 8;", "n < 2", "زوجي", "فردي"), "العدد الزوجي باقي قسمته على 2 يساوي 0."),
    q("20", `if (a > b) {\n  console.log(a);\n} else {\n  console.log(b);\n}`, `if (a < b) {\n  console.log(a);\n} else {\n  console.log(b);\n}`, `console.log(a);`, `console.log(a + b);`, "`a > b` خطأ فتتنفذ `else`.", `let a = 12;\nlet b = 20;`),
  ],
  // المتوسط: else if، المعاملات المنطقية، تتبع القيم
  medium: [
    q("البطارية منخفضة.", chain("let b = 20;", "b < 10", "اشحن الآن.", "b < 30", "البطارية منخفضة.", "البطارية جيدة."), chain("let b = 20;", "b < 10", "اشحن الآن.", "b < 30", "البطارية منخفضة.", "البطارية جيدة.", "else"), chain("let b = 40;", "b < 10", "اشحن الآن.", "b < 30", "البطارية منخفضة.", "البطارية جيدة."), chain("let b = 5;", "b < 10", "اشحن الآن.", "b < 30", "البطارية منخفضة.", "البطارية جيدة."), "الشرط الإضافي يُكتب `else if` وليس `else`."),
    ...[["B", 75, 90, 70], ["A", 95, 90, 70], ["C", 40, 90, 70]].map(([g, s, h, m]) => {
      const p = (n) => chain(`let s = ${n};`, `s >= ${h}`, "A", `s >= ${m}`, "B", "C");
      const others = { A: [75, 40], B: [95, 40], C: [95, 75] }[g];
      return q(g, p(s), p(others[0]), p(others[1]), chain(`let s = ${s};`, `s >= ${h}`, "A", `s >= ${m}`, "B", "C", "else"), `نختبر الشروط بالترتيب، والناتج هنا \`${g}\`.`);
    }),
    q("مسموح", ie("let age = 16;\nlet ticket = true;", "age >= 15 && ticket == true", "مسموح", "ممنوع"), ie("let age = 14;\nlet ticket = true;", "age >= 15 && ticket == true", "مسموح", "ممنوع"), ie("let age = 16;\nlet ticket = false;", "age >= 15 && ticket == true", "مسموح", "ممنوع"), ie("let age = 16;\nlet ticket = true;", "age < 15 && ticket == true", "مسموح", "ممنوع"), "`&&` تحتاج الشرطين صحيحين."),
    q("إجازة", ie(`let day = "الجمعة";`, `day == "الجمعة" || day == "السبت"`, "إجازة", "دراسة"), ie(`let day = "الأحد";`, `day == "الجمعة" || day == "السبت"`, "إجازة", "دراسة"), ie(`let day = "الجمعة";`, `day == "الجمعة" && day == "السبت"`, "إجازة", "دراسة"), ie(`let day = "الجمعة";`, `day != "الجمعة"`, "إجازة", "دراسة"), "`||` يكفيها شرط واحد صحيح."),
    q("true", log("!(x > 10)"), log("x > 10"), log("x != 5"), log("x == 10"), "`!` تعكس القيمة المنطقية.", `let x = 5;`),
    q("false", log("a > 3 && a < 8"), log("a > 3 || a < 8"), log("a == 10"), log("a != 3"), "10 ليست أقل من 8.", `let a = 10;`),
    q("سأشتري.\n2000", `if (price <= wallet) {\n  console.log("سأشتري.");\n  wallet = wallet - price;\n}\nconsole.log(wallet);`, `if (price > wallet) {\n  console.log("سأشتري.");\n  wallet = wallet - price;\n}\nconsole.log(wallet);`, `if (price <= wallet) {\n  console.log("سأشتري.");\n}\nconsole.log(wallet);`, `console.log(wallet);\nif (price <= wallet) {\n  console.log("سأشتري.");\n}`, "`5000 - 3000 = 2000`.", `let price = 3000;\nlet wallet = 5000;`),
    q("أكبر من 10", chain("let n = 15;", "n == 7", "سبعة", "n > 10", "أكبر من 10", "غير ذلك"), chain("let n = 7;", "n == 7", "سبعة", "n > 10", "أكبر من 10", "غير ذلك"), chain("let n = 9;", "n == 7", "سبعة", "n > 10", "أكبر من 10", "غير ذلك"), chain("let n = 15;", "n == 7", "سبعة", "n < 10", "أكبر من 10", "غير ذلك"), "15 لا تساوي 7 وأكبر من 10."),
    q("16", log("(3 + 5) * 2"), log("3 + 5 * 2"), log("3 * 5 + 2"), log("3 + 5 + 2"), "الأقواس تُحسب أولاً."),
    q("12", `a = a + b;\nconsole.log(a);`, `b = a;\nconsole.log(b);`, `console.log(a);\na = a + b;`, `console.log("a + b");`, "`8 + 4 = 12`.", `let a = 8;\nlet b = 4;`),
    q("أحمر\nانتهى", `if (c == "red") {\n  console.log("أحمر");\n}\nconsole.log("انتهى");`, `if (c == "blue") {\n  console.log("أحمر");\n}\nconsole.log("انتهى");`, `if (c == "red") {\n  console.log("أحمر");\n} else {\n  console.log("انتهى");\n}`, `console.log("انتهى");\nif (c == "red") {\n  console.log("أحمر");\n}`, "السطر خارج `if` يتنفذ دائماً.", `let c = "red";`),
    q("خطر", ie("let t = 45;", "t < 0 || t > 40", "خطر", "طبيعي"), ie("let t = 45;", "t < 0 && t > 40", "خطر", "طبيعي"), ie("let t = 25;", "t < 0 || t > 40", "خطر", "طبيعي"), ie("let t = 45;", "t < 40", "خطر", "طبيعي"), "يكفي تحقق شرط واحد مع `||`."),
    q("شكراً\nشكراً", `console.log(g);\nconsole.log(g);`, `console.log(g);\ng = "أهلاً";\nconsole.log(g);`, `console.log("g");\nconsole.log("g");`, `console.log(g + g);`, "طباعتان منفصلتان لنفس المتغير.", `let g = "شكراً";`),
  ],
  // المتقدم: الدوال، أنواع البيانات، المصفوفات
  hard: [
    q("أهلاً", `function hi() {\n  console.log("أهلاً");\n}\nhi();`, `function hi() {\n  console.log("أهلاً");\n}`, `hi() {\n  console.log("أهلاً");\n}\nhi();`, `function hi() {\n  console.log("أهلاً");\n}\nhello();`, "الدالة لا تعمل إلا عند استدعائها باسمها."),
    q("مرحباً علي", `greet("علي");`, `greet(علي);`, `greet("name");`, `console.log(greet);`, "نمرّر النص للدالة بين علامتي تنصيص.", `function greet(name) {\n  console.log("مرحباً " + name);\n}`),
    q("9", log("add(4, 5)"), log("add(4, 4)"), log(`add("4", "5")`), log("add(5, 5)"), "`return` ترجع مجموع القيمتين.", `function add(a, b) {\n  return a + b;\n}`),
    q("36", log("square(3) * 4"), log("square(3) + 4"), log("square(4)"), log("square(3 + 4)"), "`square(3)` ترجع 9.", `function square(n) {\n  return n * n;\n}`),
    q("أ\nب\nأ", `one();\ntwo();\none();`, `one();\none();\ntwo();`, `two();\none();\ntwo();`, `one();\ntwo();`, "الاستدعاءات تتنفذ بالترتيب.", `function one() {\n  console.log("أ");\n}\nfunction two() {\n  console.log("ب");\n}`),
    q("كبير", log("check(20)"), log("check(5)"), log("check(10)"), log(`"check(20)"`), "الشرط `n > 10` يتحقق مع 20 فقط.", `function check(n) {\n  if (n > 10) {\n    return "كبير";\n  }\n  return "صغير";\n}`),
    q("number", log("typeof 25"), log(`typeof "25"`), log("typeof true"), log("25"), "`25` بدون تنصيص نوعها `number`."),
    q("string", log(`typeof "true"`), log("typeof true"), log("typeof 7"), log(`"true"`), "أي قيمة بين تنصيص نوعها `string`."),
    q("boolean", log("typeof (5 > 2)"), log("typeof 5"), log(`typeof "false"`), log("5 > 2"), "نتيجة المقارنة قيمة منطقية."),
    q("موز", log("fruits[1]"), log("fruits[0]"), log("fruits[2]"), log(`"fruits[1]"`), "الترقيم يبدأ من 0.", `let fruits = ["تفاح", "موز", "عنب"];`),
    q("4", log("nums.length"), log("nums[3]"), log("nums[0]"), log("nums.length - 1"), "`length` عدد العناصر.", `let nums = [2, 6, 7, 9];`),
    q("30", log("a[a.length - 1]"), log("a[a.length]"), log("a[3]"), log("a[0]"), "آخر عنصر رقمه `length - 1`.", `let a = [10, 20, 30];`),
    q("50", `a[1] = 50;\nconsole.log(a[1]);`, `a[2] = 50;\nconsole.log(a[1]);`, `console.log(a[1]);\na[1] = 50;`, `a = 50;\nconsole.log(a[1]);`, "العنصر الثاني رقمه 1.", `let a = [1, 2, 3];`),
    q("3\nقلم", `list.push("قلم");\nconsole.log(list.length);\nconsole.log(list[2]);`, `console.log(list.length);\nconsole.log(list[1]);`, `list.push("قلم");\nconsole.log(list[2]);\nconsole.log(list.length);`, `list[0] = "قلم";\nconsole.log(list.length);\nconsole.log(list[0]);`, "`push` تضيف عنصراً في آخر المصفوفة.", `let list = ["كتاب", "كراسة"];`),
    q("15", log("total(scores)"), log("scores[0] + scores[2]"), log("scores.length"), log("total(scores) - scores[0]"), "الدالة تجمع أول عنصرين: `7 + 8`.", `let scores = [7, 8, 9];\nfunction total(s) {\n  return s[0] + s[1];\n}`),
    // for loop
    q("1\n2\n3", `for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}`, `for (let i = 0; i < 3; i++) {\n  console.log(i);\n}`, `for (let i = 1; i < 3; i++) {\n  console.log(i);\n}`, `for (let i = 1; i <= 4; i++) {\n  console.log(i);\n}`, "نبدأ من 1 ونستمر طالما `i <= 3`."),
    q("أهلاً\nأهلاً\nأهلاً", `for (let i = 0; i < 3; i++) {\n  console.log("أهلاً");\n}`, `for (let i = 0; i <= 3; i++) {\n  console.log("أهلاً");\n}`, `for (let i = 1; i < 3; i++) {\n  console.log("أهلاً");\n}`, `console.log("أهلاً" * 3);`, "القيم 0 و1 و2، يعني 3 مرات."),
    q("2\n4\n6", `for (let i = 2; i <= 6; i = i + 2) {\n  console.log(i);\n}`, `for (let i = 2; i < 6; i = i + 2) {\n  console.log(i);\n}`, `for (let i = 1; i <= 6; i = i + 2) {\n  console.log(i);\n}`, `for (let i = 2; i <= 6; i++) {\n  console.log(i);\n}`, "العداد يزيد 2 في كل لفة."),
    q("10", `for (let i = 1; i <= 4; i++) {\n  sum = sum + i;\n}\nconsole.log(sum);`, `for (let i = 1; i < 4; i++) {\n  sum = sum + i;\n}\nconsole.log(sum);`, `for (let i = 1; i <= 4; i++) {\n  sum = i;\n}\nconsole.log(sum);`, `for (let i = 1; i <= 5; i++) {\n  sum = sum + i;\n}\nconsole.log(sum);`, "`1 + 2 + 3 + 4 = 10`.", `let sum = 0;`),
    // for مع array
    q("أحمد\nمنى\nعلي", `for (let i = 0; i < names.length; i++) {\n  console.log(names[i]);\n}`, `for (let i = 1; i < names.length; i++) {\n  console.log(names[i]);\n}`, `for (let i = 0; i < names.length; i++) {\n  console.log(i);\n}`, `for (let i = 0; i <= names.length; i++) {\n  console.log(names[i]);\n}`, "نبدأ من 0 ونقف قبل `length`.", `let names = ["أحمد", "منى", "علي"];`),
    q("18", `for (let i = 0; i < n.length; i++) {\n  total = total + n[i];\n}\nconsole.log(total);`, `for (let i = 1; i < n.length; i++) {\n  total = total + n[i];\n}\nconsole.log(total);`, `for (let i = 0; i < n.length; i++) {\n  total = total + i;\n}\nconsole.log(total);`, `for (let i = 0; i < n.length; i++) {\n  total = n[i];\n}\nconsole.log(total);`, "`5 + 6 + 7 = 18`.", `let n = [5, 6, 7];\nlet total = 0;`),
    q("80\n90", `for (let i = 0; i < d.length; i++) {\n  if (d[i] >= 50) {\n    console.log(d[i]);\n  }\n}`, `for (let i = 0; i < d.length; i++) {\n  if (d[i] < 50) {\n    console.log(d[i]);\n  }\n}`, `for (let i = 0; i < d.length; i++) {\n  console.log(d[i]);\n}`, `for (let i = 0; i < 2; i++) {\n  console.log(d[i]);\n}`, "`if` داخل الحلقة تطبع القيم من 50 فأكثر فقط.", `let d = [80, 30, 90];`),
    q("ج\nب\nأ", `for (let i = a.length - 1; i >= 0; i--) {\n  console.log(a[i]);\n}`, `for (let i = 0; i < a.length; i++) {\n  console.log(a[i]);\n}`, `for (let i = a.length - 1; i > 0; i--) {\n  console.log(a[i]);\n}`, `for (let i = a.length; i >= 0; i--) {\n  console.log(a[i]);\n}`, "نبدأ من آخر عنصر وننقص العداد.", `let a = ["أ", "ب", "ج"];`),
  ],
};

return QUESTIONS;
})();
