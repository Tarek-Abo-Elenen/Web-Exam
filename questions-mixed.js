const MIXED_QUESTIONS = (() => {
/*
  ============================================================
  بنك الأسئلة — ده الملف اللي تعدّل فيه الأسئلة فقط
  ============================================================

  شكل الأسئلة (زي الامتحان التجريبي): الطالب بيشوف "الناتج المطلوب"
  وبيختار البرنامج / السطر اللي بيطبع الناتج ده بالظبط.

  شكل السؤال:
    {
      text:    "نص السؤال",
      code:    `كود ثابت يظهر قبل الاختيارات (اختياري)`,
      output:  "الناتج المطلوب (سطر لكل سطر ناتج، اكتبه بـ \n بين الأسطر)",
      options: [ كود الاختيار الأول, الثاني, الثالث, الرابع ],
      answer:  1,            // رقم الإجابة الصحيحة، يبدأ من 0 (0 = الأول، 1 = الثاني ...)
      explain: "شرح قصير بيظهر بعد الإجابة",
      codeOptions: true,     // الاختيارات عبارة عن كود (بيظهر ملوّن)
    }

  ملاحظات:
  - لو في `code` فيه  ______  (فراغ)، الاختيارات بتتحط مكانه.
  - جوه النصوص العادية (text / explain) حط أي كود بين علامتين ` ` وهيظهر ملوّن.
  - تقدر تتأكد من كل الإجابات بتشغيل:  node check-questions.js
*/

const QUESTIONS = {

  // ───────────── المستوى السهل (15 سؤال): سطر واحد وعمليات بسيطة ─────────────
  easy: [
    {
      text: "أي سطر من الأسطر الآتية يطبع الناتج التالي؟",
      output: "Hello",
      codeOptions: true,
      options: [
        `console.log(Hello);`,
        `console.log("Hello");`,
        `Console.log("Hello");`,
        `console.log("Hello);`,
      ],
      answer: 1,
      explain: "النص لازم يكون بين علامتي تنصيص، وأمر `console.log` يُكتب بحروف صغيرة. `console.log(Hello)` تعتبر `Hello` متغيرًا غير موجود.",
    },
    {
      text: "أي سطر من الأسطر الآتية يطبع الناتج التالي؟",
      output: "15",
      codeOptions: true,
      options: [
        `console.log("10" + "5");`,
        `console.log(10 * 5);`,
        `console.log(10 + 5);`,
        `console.log(10 - 5);`,
      ],
      answer: 2,
      explain: "`10 + 5` تعطي `15`. أما `\"10\" + \"5\"` فنصان يتم دمجهما فيصير `105`.",
    },
    {
      text: "أي سطر من الأسطر الآتية يطبع الناتج التالي؟",
      output: "Welcome Ali",
      codeOptions: true,
      options: [
        `console.log("Welcome" + "Ali");`,
        `console.log("Welcome " + "Ali");`,
        `console.log(Welcome + Ali);`,
        `console.log("Welcome " - "Ali");`,
      ],
      answer: 1,
      explain: "المسافة لازم تكون جزءًا من النص (`\"Welcome \"`)، وإلا يلتصق الاسمان: `WelcomeAli`.",
    },
    {
      text: "بعد الكود التالي، أي سطر يطبع الناتج المطلوب؟",
      code: `let x = 5;`,
      output: "20",
      codeOptions: true,
      options: [
        `console.log("x" * 4);`,
        `console.log(x + 4);`,
        `console.log(x - 4);`,
        `console.log(x * 4);`,
      ],
      answer: 3,
      explain: "`x * 4` = `5 * 4` = `20`. السطر الأول يضرب النص `\"x\"` فيعطي `NaN`.",
    },
    {
      text: "بعد الكود التالي، أي سطر يطبع الناتج المطلوب؟",
      code: `
let a = 3;
let b = 4;`,
      output: "7",
      codeOptions: true,
      options: [
        `console.log(a + b);`,
        `console.log(a * b);`,
        `console.log("a" + "b");`,
        `console.log(b - a);`,
      ],
      answer: 0,
      explain: "`a + b` = `3 + 4` = `7`. الضرب يعطي `12`، والطرح يعطي `1`، و`\"a\" + \"b\"` تطبع `ab`.",
    },
    {
      text: "بعد الكود التالي، أي سطر يطبع الناتج المطلوب؟",
      code: `let age = 16;`,
      output: "true",
      codeOptions: true,
      options: [
        `console.log(age < 10);`,
        `console.log(age);`,
        `console.log(age > 10);`,
        `console.log(age == 10);`,
      ],
      answer: 2,
      explain: "`16 > 10` صحيحة فتطبع `true`. باقي المقارنات ناتجها `false`، والسطر الثاني يطبع `16`.",
    },
    {
      text: "أي برنامج من الآتي يطبع الناتج التالي؟",
      output: "Hi\nBye",
      codeOptions: true,
      options: [
        `console.log("Hi" + "Bye");`,
        `
console.log("Hi");
console.log("Bye");`,
        `
console.log("Bye");
console.log("Hi");`,
        `console.log("Hi Bye");`,
      ],
      answer: 1,
      explain: "كل `console.log` تطبع في سطر جديد وبنفس ترتيب كتابتها. الاختيار الأول والأخير يطبعان كل شيء في سطر واحد.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يطبع الناتج المطلوب؟",
      code: `let x = 10;`,
      output: "Yes",
      codeOptions: true,
      options: [
        `
if (x < 5) {
  console.log("Yes");
} else {
  console.log("No");
}`,
        `
if (x == 5) {
  console.log("Yes");
} else {
  console.log("No");
}`,
        `
if (x > 10) {
  console.log("Yes");
} else {
  console.log("No");
}`,
        `
if (x > 5) {
  console.log("Yes");
} else {
  console.log("No");
}`,
      ],
      answer: 3,
      explain: "الشرط `x > 5` يعني `10 > 5` وهو صحيح فيُطبع `Yes`. الشروط الأخرى كلها غير صحيحة فتطبع `No`.",
    },
    {
      text: "أي برنامج من الآتي يطبع الناتج التالي؟",
      output: "1\n2\n3",
      codeOptions: true,
      options: [
        `
for (let i = 1; i <= 3; i++) {
  console.log(i);
}`,
        `
for (let i = 0; i < 3; i++) {
  console.log(i);
}`,
        `
for (let i = 1; i < 3; i++) {
  console.log(i);
}`,
        `
for (let i = 1; i <= 4; i++) {
  console.log(i);
}`,
      ],
      answer: 0,
      explain: "نبدأ من `1` ونستمر طالما `i <= 3`. الثاني يبدأ من `0`، والثالث يتوقف عند `2`، والرابع يصل إلى `4`.",
    },
    {
      text: "بعد الكود التالي، أي سطر يطبع الناتج المطلوب؟",
      code: `let colors = ["Red", "Green", "Blue"];`,
      output: "Red",
      codeOptions: true,
      options: [
        `console.log(colors[1]);`,
        `console.log(colors[0]);`,
        `console.log(colors(0));`,
        `console.log(colors[3]);`,
      ],
      answer: 1,
      explain: "ترقيم عناصر المصفوفة يبدأ من `0`، فالعنصر الأول هو `colors[0]`.",
    },
    {
      text: "بعد الكود التالي، أي سطر يطبع الناتج المطلوب (عدد عناصر المصفوفة)؟",
      code: `let nums = [4, 8, 12];`,
      output: "3",
      codeOptions: true,
      options: [
        `console.log(nums[3]);`,
        `console.log(nums[0]);`,
        `console.log(nums.length);`,
        `console.log(nums.length + 1);`,
      ],
      answer: 2,
      explain: "الخاصية `length` ترجع عدد العناصر وهو `3`. أما `nums[3]` فخارج المصفوفة وتطبع `undefined`.",
    },
    {
      text: "بعد الكود التالي، أي سطر يطبع الناتج المطلوب؟",
      code: `let name = "Sara";`,
      output: "Hello Sara",
      codeOptions: true,
      options: [
        `console.log("Hello" + name);`,
        `console.log("Hello name");`,
        `console.log("Hello " + "name");`,
        `console.log("Hello " + name);`,
      ],
      answer: 3,
      explain: "نستخدم المتغير `name` بدون علامتي تنصيص حتى تُطبع قيمته. وضعه بين علامتي تنصيص يطبع الكلمة `name` نفسها.",
    },
    {
      text: "أي سطر من الأسطر الآتية يطبع الناتج التالي؟",
      output: "8",
      codeOptions: true,
      options: [
        `console.log(2 + 3 * 2);`,
        `console.log((2 + 3) * 2);`,
        `console.log(2 + 3 + 2);`,
        `console.log(2 * 3 * 2);`,
      ],
      answer: 0,
      explain: "الضرب قبل الجمع: `3 * 2 = 6` ثم `2 + 6 = 8`. الأقواس في الاختيار الثاني تجعل الجمع أولًا فيعطي `10`.",
    },
    {
      text: "بعد الكود التالي، أي سطر يطبع الناتج المطلوب؟",
      code: `
let x = 5;
x = x + 5;`,
      output: "10",
      codeOptions: true,
      options: [
        `console.log("x");`,
        `console.log(x);`,
        `console.log(x + 5);`,
        `console.log(5);`,
      ],
      answer: 1,
      explain: "بعد السطر `x = x + 5` أصبحت قيمة `x` تساوي `10`، فنطبعها بـ `console.log(x)`.",
    },
    {
      text: "بعد تعريف الدالة التالية، أي سطر يجعل الكود يطبع الناتج المطلوب؟",
      code: `
function sayHi() {
  console.log("Hi");
}`,
      output: "Hi",
      codeOptions: true,
      options: [
        `sayHi;`,
        `console.log(sayHi);`,
        `sayHi();`,
        `function sayHi();`,
      ],
      answer: 2,
      explain: "الدالة لا تعمل إلا عند استدعائها بأقواس: `sayHi()`. كتابة الاسم وحده لا يستدعيها.",
    },
  ],

  // ───────────── المستوى المتوسط (20 سؤال): شروط وحلقات ودوال ومصفوفات ─────────────
  medium: [
    {
      text: "أي سطر من الأسطر الآتية يطبع الناتج التالي؟",
      output: "53",
      codeOptions: true,
      options: [
        `console.log(5 + 3);`,
        `console.log("5" + 3);`,
        `console.log("5" - 3);`,
        `console.log(5 * 3);`,
      ],
      answer: 1,
      explain: "`\"5\"` نص، فتدمج `+` النصين وتطبع `53`. الجمع العادي يعطي `8`.",
    },
    {
      text: "أي سطر من الأسطر الآتية يطبع الناتج التالي؟",
      output: "2.5",
      codeOptions: true,
      options: [
        `console.log(10 % 4);`,
        `console.log(10 - 4);`,
        `console.log(4 / 10);`,
        `console.log(10 / 4);`,
      ],
      answer: 3,
      explain: "`10 / 4 = 2.5`. العلامة `%` تعطي باقي القسمة (`2`)، و`4 / 10` تعطي `0.4`.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يطبع الناتج المطلوب؟",
      code: `let mark = 50;`,
      output: "Pass",
      codeOptions: true,
      options: [
        `
if (mark > 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}`,
        `
if (mark < 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}`,
        `
if (mark >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}`,
        `
if (mark == 60) {
  console.log("Pass");
} else {
  console.log("Fail");
}`,
      ],
      answer: 2,
      explain: "الدرجة `50` تساوي حد النجاح، لذلك نحتاج `>=` (أكبر من أو يساوي). `>` لا تشمل `50` فتطبع `Fail`.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يطبع الناتج المطلوب؟",
      code: `let score = 70;`,
      output: "B",
      codeOptions: true,
      options: [
        `
if (score >= 90) {
  console.log("A");
} else if (score >= 75) {
  console.log("B");
} else {
  console.log("C");
}`,
        `
if (score >= 90) {
  console.log("A");
} else if (score >= 60) {
  console.log("B");
} else {
  console.log("C");
}`,
        `
if (score >= 60) {
  console.log("A");
} else if (score >= 90) {
  console.log("B");
} else {
  console.log("C");
}`,
        `
if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else {
  console.log("C");
}`,
      ],
      answer: 1,
      explain: "الدرجة `70` أقل من `90` وأكبر من `60`. الاختياران الأول والرابع يطبعان `C` لأن `70` أقل من `75` و`80`، والثالث يبدأ بالشرط الأصغر فيطبع `A`.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يطبع الناتج المطلوب؟",
      code: `
let age = 20;
let hasId = false;`,
      output: "Stop",
      codeOptions: true,
      options: [
        `
if (age >= 18 && hasId) {
  console.log("Enter");
} else {
  console.log("Stop");
}`,
        `
if (age >= 18 || hasId) {
  console.log("Enter");
} else {
  console.log("Stop");
}`,
        `
if (age >= 18) {
  console.log("Enter");
} else {
  console.log("Stop");
}`,
        `
if (!hasId || age < 18) {
  console.log("Enter");
} else {
  console.log("Stop");
}`,
      ],
      answer: 0,
      explain: "`&&` تحتاج الشرطين معًا، و`hasId` قيمتها `false` فيُنفذ `else`. أما `||` فيكفي فيها شرط واحد صحيح (`age >= 18`) فتطبع `Enter`.",
    },
    {
      text: "أي برنامج من الآتي يطبع الناتج التالي؟",
      output: "0\n1\n2\n3",
      codeOptions: true,
      options: [
        `
for (let i = 0; i <= 4; i++) {
  console.log(i);
}`,
        `
for (let i = 1; i < 4; i++) {
  console.log(i);
}`,
        `
for (let i = 0; i < 4; i++) {
  console.log(i);
}`,
        `
for (let i = 0; i < 3; i++) {
  console.log(i);
}`,
      ],
      answer: 2,
      explain: "نبدأ من `0` ونتوقف قبل `4`. الأول يصل إلى `4`، والثاني يبدأ من `1`، والرابع يتوقف عند `2`.",
    },
    {
      text: "أي برنامج من الآتي يطبع الناتج التالي؟",
      output: "1\n2\n3\n4\n5",
      codeOptions: true,
      options: [
        `
for (let i = 0; i <= 5; i++) {
  console.log(i);
}`,
        `
for (let i = 1; i < 5; i++) {
  console.log(i);
}`,
        `
for (let i = 2; i <= 5; i++) {
  console.log(i);
}`,
        `
for (let i = 1; i <= 5; i++) {
  console.log(i);
}`,
      ],
      answer: 3,
      explain: "نبدأ من `1` ونزيد `1` كل مرة (`i++`) طالما `i <= 5`. الأول يبدأ من `0`، والثاني يتوقف عند `4`، والثالث يبدأ من `2`.",
    },
    {
      text: "أي برنامج من الآتي يطبع الأعداد الزوجية التالية؟",
      output: "2\n4\n6\n8\n10",
      codeOptions: true,
      options: [
        `
for (let i = 0; i <= 10; i = i + 2) {
  console.log(i);
}`,
        `
for (let i = 2; i <= 10; i = i + 2) {
  console.log(i);
}`,
        `
for (let i = 2; i < 10; i = i + 2) {
  console.log(i);
}`,
        `
for (let i = 1; i <= 10; i++) {
  console.log(i);
}`,
      ],
      answer: 1,
      explain: "نبدأ من `2` ونزيد بمقدار `2` حتى `10` (مع `<=` لتشمل `10`). الأول يبدأ من `0`، والثالث لا يصل إلى `10`.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يطبع الناتج المطلوب (مجموع الأرقام من 1 إلى 5)؟",
      code: `let sum = 0;`,
      output: "15",
      codeOptions: true,
      options: [
        `
for (let i = 1; i <= 5; i++) {
  sum = sum + i;
}
console.log(sum);`,
        `
for (let i = 1; i < 5; i++) {
  sum = sum + i;
}
console.log(sum);`,
        `
for (let i = 1; i <= 5; i++) {
  sum = i;
}
console.log(sum);`,
        `
for (let i = 1; i <= 5; i++) {
  sum = sum * i;
}
console.log(sum);`,
      ],
      answer: 0,
      explain: "`1 + 2 + 3 + 4 + 5 = 15`. الثاني ينسى الرقم `5` فيطبع `10`، والثالث يستبدل المجموع فيطبع `5`، والرابع يضرب في صفر فيطبع `0`.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يطبع الناتج المطلوب؟",
      code: `let names = ["Ali", "Sara", "Omar"];`,
      output: "Ali\nSara\nOmar",
      codeOptions: true,
      options: [
        `
for (let i = 1; i < names.length; i++) {
  console.log(names[i]);
}`,
        `
for (let i = 0; i <= names.length; i++) {
  console.log(names[i]);
}`,
        `
for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
}`,
        `console.log(names.length);`,
      ],
      answer: 2,
      explain: "نمر على كل الفهارس من `0` حتى `names.length - 1`. الأول يبدأ من `1` فيفوّت `Ali`، والثاني يزيد سطر `undefined` في النهاية.",
    },
    {
      text: "بعد تعريف الدالة التالية، أي سطر يطبع الناتج المطلوب؟",
      code: `
function double(n) {
  return n * 2;
}`,
      output: "14",
      codeOptions: true,
      options: [
        `console.log(double(2));`,
        `console.log(double(7));`,
        `console.log(double);`,
        `double(7);`,
      ],
      answer: 1,
      explain: "`double(7)` ترجع `14` ونطبعها بـ `console.log`. السطر الأخير يحسب القيمة لكنه لا يطبعها.",
    },
    {
      text: "بعد تعريف الدالة التالية، أي سطر يطبع الناتج المطلوب؟",
      code: `
function welcome(name) {
  return "Welcome " + name;
}`,
      output: "Welcome Sara",
      codeOptions: true,
      options: [
        `console.log(welcome);`,
        `welcome("Sara");`,
        `console.log(welcome("name"));`,
        `console.log(welcome("Sara"));`,
      ],
      answer: 3,
      explain: "نرسل القيمة `\"Sara\"` للدالة ونطبع ما ترجعه. `welcome(\"name\")` ترسل الكلمة `name` نفسها فتطبع `Welcome name`.",
    },
    {
      text: "بعد تعريف الدالة التالية، أي برنامج يطبع الناتج المطلوب؟",
      code: `
function star() {
  console.log("*");
}`,
      output: "*\n*\n*",
      codeOptions: true,
      options: [
        `
star();
star();
star();`,
        `
star();
star();`,
        `
star;
star;
star;`,
        `star(3);`,
      ],
      answer: 0,
      explain: "كل استدعاء `star()` يطبع `*` مرة واحدة، فنحتاج 3 استدعاءات. `star(3)` تستدعي الدالة مرة واحدة فقط.",
    },
    {
      text: "بعد الكود التالي، أي سطر يطبع آخر عنصر في المصفوفة؟",
      code: `let nums = [4, 8, 15, 16];`,
      output: "16",
      codeOptions: true,
      options: [
        `console.log(nums[nums.length]);`,
        `console.log(nums.length);`,
        `console.log(nums[nums.length - 1]);`,
        `console.log(nums[4]);`,
      ],
      answer: 2,
      explain: "آخر فهرس يساوي `length - 1` أي `3`. الفهرس `4` غير موجود فيطبع `undefined`، و`nums.length` تطبع `4`.",
    },
    {
      text: "أي سطر من الأسطر الآتية يطبع الناتج التالي؟",
      output: "9",
      codeOptions: true,
      options: [
        `console.log(Math.round(9.99));`,
        `console.log(Math.floor(9.99));`,
        `console.log(Math.min(9.99, 12));`,
        `console.log(Math.max(9, 5, 12));`,
      ],
      answer: 1,
      explain: "`Math.floor` تقرّب لأسفل فتطبع `9`. أما `Math.round` فتقرّب لأقرب عدد (`10`)، و`Math.max` تطبع `12`.",
    },
    {
      text: "بعد الكود التالي، أي سطر يطبع الناتج المطلوب؟",
      code: `
let a = "7";
let b = 3;`,
      output: "string",
      codeOptions: true,
      options: [
        `console.log(typeof (a + b));`,
        `console.log(typeof (a * b));`,
        `console.log(typeof b);`,
        `console.log(typeof (b > 1));`,
      ],
      answer: 0,
      explain: "`a + b` تدمج النص مع الرقم فتنتج `\"73\"` من النوع `string`. باقي الاختيارات تطبع `number` و`number` و`boolean`.",
    },
    {
      text: "أي برنامج من الآتي يطبع الناتج التالي؟",
      output: "true\nfalse",
      codeOptions: true,
      options: [
        `
console.log(3 === "3");
console.log(3 == "3");`,
        `
console.log(3 == 3);
console.log(3 === 3);`,
        `
console.log(3 === "3");
console.log(3 === "3");`,
        `
console.log(3 == "3");
console.log(3 === "3");`,
      ],
      answer: 3,
      explain: "`==` تقارن القيمة فقط فتعطي `true`، و`===` تقارن القيمة والنوع فتعطي `false` لأن `3` رقم و`\"3\"` نص.",
    },
    {
      text: "بعد تعريف الدالة التالية، أي سطر يطبع الناتج المطلوب؟",
      code: `
function check(age) {
  if (age >= 18) {
    return "Adult";
  }
  return "Child";
}`,
      output: "Adult",
      codeOptions: true,
      options: [
        `console.log(check(10));`,
        `console.log(check(20));`,
        `console.log(check);`,
        `check(20);`,
      ],
      answer: 1,
      explain: "`check(20)` ترجع `Adult` لأن `20 >= 18`. و`check(10)` ترجع `Child`. السطر الأخير لا يطبع شيئًا.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يطبع عدد الأرقام الأكبر من `7` في المصفوفة؟",
      code: `
let count = 0;
let nums = [5, 12, 8, 20];`,
      output: "3",
      codeOptions: true,
      options: [
        `
for (let i = 0; i < nums.length; i++) {
  if (nums[i] > 8) {
    count++;
  }
}
console.log(count);`,
        `
for (let i = 0; i < nums.length; i++) {
  if (nums[i] >= 5) {
    count++;
  }
}
console.log(count);`,
        `
for (let i = 0; i < nums.length; i++) {
  if (nums[i] > 7) {
    count++;
  }
}
console.log(count);`,
        `
for (let i = 0; i < nums.length; i++) {
  if (nums[i] > 20) {
    count++;
  }
}
console.log(count);`,
      ],
      answer: 2,
      explain: "الأرقام الأكبر من `7` هي `12` و`8` و`20` أي 3. الشرط `> 8` يطبع `2`، والشرط `>= 5` يطبع `4`، والشرط `> 20` يطبع `0`.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يطبع الناتج المطلوب؟",
      code: `let day = "Friday";`,
      output: "Weekend",
      codeOptions: true,
      options: [
        `
if (day == "Friday" && day == "Saturday") {
  console.log("Weekend");
} else {
  console.log("Work");
}`,
        `
if (day == "Sunday" || day == "Saturday") {
  console.log("Weekend");
} else {
  console.log("Work");
}`,
        `
if (day == "Friday") {
  console.log("Work");
} else {
  console.log("Weekend");
}`,
        `
if (day == "Friday" || day == "Saturday") {
  console.log("Weekend");
} else {
  console.log("Work");
}`,
      ],
      answer: 3,
      explain: "`||` تكفي فيها حالة واحدة صحيحة، واليوم هو `Friday`. الاختيار الأول لا يمكن أن يتحقق لأن اليوم لا يكون يومين معًا.",
    },
  ],

  // ───────────── المستوى المتقدم (15 سؤال): for ومصفوفات ودوال في حدود المنهج ─────────────
  hard: [
    {
      text: "أي برنامج من الآتي يطبع الناتج التالي؟",
      output: "3\n4\n5\n6",
      codeOptions: true,
      options: [
        `
for (let i = 3; i < 6; i++) {
  console.log(i);
}`,
        `
for (let i = 3; i <= 6; i++) {
  console.log(i);
}`,
        `
for (let i = 1; i <= 6; i++) {
  console.log(i);
}`,
        `
for (let i = 4; i <= 6; i++) {
  console.log(i);
}`,
      ],
      answer: 1,
      explain: "نبدأ من `3` ونستمر طالما `i <= 6`. الأول يتوقف عند `5`، والثالث يبدأ من `1`، والرابع يبدأ من `4`.",
    },
    {
      text: "أي برنامج من الآتي يطبع الناتج التالي؟",
      output: "10\n20\n30",
      codeOptions: true,
      options: [
        `
for (let i = 10; i <= 30; i = i + 10) {
  console.log(i);
}`,
        `
for (let i = 10; i < 30; i = i + 10) {
  console.log(i);
}`,
        `
for (let i = 0; i <= 30; i = i + 10) {
  console.log(i);
}`,
        `
for (let i = 10; i <= 30; i++) {
  console.log(i);
}`,
      ],
      answer: 0,
      explain: "نبدأ من `10` ونزيد `10` كل مرة حتى `30`. الثاني يتوقف عند `20`، والثالث يبدأ من `0`، والرابع يزيد `1` فقط.",
    },
    {
      text: "أي برنامج من الآتي يطبع الناتج التالي؟",
      output: "5\n10\n15",
      codeOptions: true,
      options: [
        `
for (let i = 1; i <= 3; i++) {
  console.log(i);
}`,
        `
for (let i = 1; i <= 3; i++) {
  console.log(i + 5);
}`,
        `
for (let i = 1; i <= 3; i++) {
  console.log(i * 5);
}`,
        `
for (let i = 1; i <= 5; i++) {
  console.log(i * 5);
}`,
      ],
      answer: 2,
      explain: "`i` تأخذ `1` ثم `2` ثم `3`، ونضرب كل قيمة في `5`. الأول يطبع `1, 2, 3`، والثاني يطبع `6, 7, 8`، والرابع يكمل حتى `25`.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يطبع مجموع الأرقام من `2` إلى `4`؟",
      code: `
let total = 0;`,
      output: "9",
      codeOptions: true,
      options: [
        `
for (let i = 2; i < 4; i++) {
  total = total + i;
}
console.log(total);`,
        `
for (let i = 2; i <= 4; i++) {
  total = i;
}
console.log(total);`,
        `
for (let i = 2; i <= 5; i++) {
  total = total + i;
}
console.log(total);`,
        `
for (let i = 2; i <= 4; i++) {
  total = total + i;
}
console.log(total);`,
      ],
      answer: 3,
      explain: "`2 + 3 + 4 = 9`. الأول يطبع `5`، والثاني يستبدل القيمة فيطبع `4`، والثالث يطبع `14`.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يطبع الناتج المطلوب؟",
      code: `
let temps = [36, 35, 26, 27, 28, 33];`,
      output: "26\n28",
      codeOptions: true,
      options: [
        `
console.log(temps[2]);
console.log(temps[4]);`,
        `
console.log(temps[3]);
console.log(temps[5]);`,
        `
console.log(temps[1]);
console.log(temps[3]);`,
        `
console.log(temps[4]);
console.log(temps[2]);`,
      ],
      answer: 0,
      explain: "الترقيم يبدأ من `0`: `temps[2]` تساوي `26` و`temps[4]` تساوي `28`.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يطبع الناتج المطلوب؟",
      code: `
let nums = [1, 2, 3];`,
      output: "10\n20\n30",
      codeOptions: true,
      options: [
        `
for (let i = 0; i < nums.length; i++) {
  console.log(nums[i]);
}`,
        `
for (let i = 0; i < nums.length; i++) {
  console.log(i * 10);
}`,
        `
for (let i = 0; i < nums.length; i++) {
  console.log(nums[i] * 10);
}`,
        `
for (let i = 1; i < nums.length; i++) {
  console.log(nums[i] * 10);
}`,
      ],
      answer: 2,
      explain: "نمر على كل عنصر ونضربه في `10`. الأول يطبع `1, 2, 3`، والثاني يطبع `0, 10, 20`، والرابع يفوّت أول عنصر.",
    },
    {
      text: "أكمل الفراغ ليطبع الكود مجموع المسافات:",
      code: `
let runLogs = [5, 2, 4, 1, 3, 3];
let total = 0;
for (let i = 0; i < runLogs.length; i++) {
  ______
}
console.log(total);`,
      output: "18",
      codeOptions: true,
      options: [
        `total = runLogs[i];`,
        `total = total + i;`,
        `total = total + runLogs.length;`,
        `total = total + runLogs[i];`,
      ],
      answer: 3,
      explain: "في كل دورة نضيف العنصر الحالي `runLogs[i]` إلى `total`.",
    },
    {
      text: "بعد الكود التالي، أي سطر يطبع متوسط الدرجات؟",
      code: `
let marks = [70, 80, 90];
let total = 0;
for (let i = 0; i < marks.length; i++) {
  total = total + marks[i];
}`,
      output: "80",
      codeOptions: true,
      options: [
        `console.log(total);`,
        `console.log(total / marks.length);`,
        `console.log(marks.length);`,
        `console.log(total + marks.length);`,
      ],
      answer: 1,
      explain: "المتوسط = المجموع ÷ عدد العناصر: `240 / 3 = 80`.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يطبع درجات الناجحين فقط (من `50` فأكثر)؟",
      code: `
let marks = [70, 40, 50, 90];`,
      output: "70\n50\n90",
      codeOptions: true,
      options: [
        `
for (let i = 0; i < marks.length; i++) {
  if (marks[i] > 50) {
    console.log(marks[i]);
  }
}`,
        `
for (let i = 0; i < marks.length; i++) {
  if (marks[i] >= 50) {
    console.log(marks[i]);
  }
}`,
        `
for (let i = 0; i < marks.length; i++) {
  if (marks[i] < 50) {
    console.log(marks[i]);
  }
}`,
        `
for (let i = 0; i < marks.length; i++) {
  if (marks[i] >= 70) {
    console.log(marks[i]);
  }
}`,
      ],
      answer: 1,
      explain: "الشرط `>= 50` يشمل الدرجة `50` نفسها. `> 50` لا تطبعها، و`< 50` تطبع الراسبين.",
    },
    {
      text: "بعد تعريف الدالة التالية، أي سطر يطبع الناتج المطلوب؟",
      code: `
function split3(total) {
  let result = total / 3;
  return result;
}`,
      output: "300",
      codeOptions: true,
      options: [
        `console.log(split3(300));`,
        `split3(900);`,
        `console.log(split3(900));`,
        `console.log(split3);`,
      ],
      answer: 2,
      explain: "`split3(900)` ترجع `900 / 3 = 300` ونطبعها بـ `console.log`. السطر الثاني يحسب ولا يطبع.",
    },
    {
      text: "بعد تعريف الدالة التالية، أي سطر يطبع الناتج المطلوب؟",
      code: `
function sum(num1, num2) {
  let result = num1 + num2;
  return result;
}`,
      output: "30",
      codeOptions: true,
      options: [
        `console.log(sum(10, 20));`,
        `console.log(sum(30, 30));`,
        `console.log(sum(10) + 20);`,
        `console.log(sum(3, 0));`,
      ],
      answer: 0,
      explain: "الدالة تستقبل رقمين وترجع مجموعهما: `10 + 20 = 30`.",
    },
    {
      text: "أي دالة من الآتي تجعل الكود يطبع الناتج المطلوب؟",
      code: `
______
console.log(calc(5));`,
      output: "20",
      codeOptions: true,
      options: [
        `
function calc(num) {
  return num + 5;
}`,
        `
function calc(num) {
  return num * 4;
}`,
        `
function calc(num) {
  return num;
}`,
        `
function calc(num) {
  return num * num;
}`,
      ],
      answer: 1,
      explain: "`calc(5)` يجب أن ترجع `20`، و`5 * 4 = 20`. الأولى ترجع `10`، والثالثة `5`، والرابعة `25`. الاختيار الصحيح يكمل الكود مكان الفراغ.",
    },
    {
      text: "أي برنامج من الآتي يطبع الناتج التالي؟",
      output: "50\n5",
      codeOptions: true,
      options: [
        `
console.log(Math.min(5, 10, 50));
console.log(Math.max(5, 10, 50));`,
        `
console.log(Math.max(5, 10, 50));
console.log(Math.max(5, 10));`,
        `
console.log(Math.max(5, 10, 50));
console.log(Math.min(5, 10, 50));`,
        `
console.log(Math.round(50.7));
console.log(Math.floor(5.9));`,
      ],
      answer: 2,
      explain: "`Math.max` ترجع أكبر رقم `50`، و`Math.min` ترجع أصغر رقم `5`. الرابع يطبع `51` ثم `5`.",
    },
    {
      text: "بعد تعريف الدالة التالية، أي برنامج يطبع الناتج المطلوب؟",
      code: `
function double(num) {
  return num * 2;
}`,
      output: "2\n4\n6",
      codeOptions: true,
      options: [
        `
for (let i = 1; i <= 3; i++) {
  console.log(double(i));
}`,
        `
for (let i = 1; i <= 3; i++) {
  console.log(i);
}`,
        `
for (let i = 0; i < 3; i++) {
  console.log(double(i));
}`,
        `
for (let i = 1; i <= 6; i++) {
  console.log(double(i));
}`,
      ],
      answer: 0,
      explain: "الحلقة ترسل `1` ثم `2` ثم `3` للدالة، وكل رقم يتضاعف.",
    },
    {
      text: "بعد الكود التالي، أي برنامج يزود `5` درجات لكل طالب ويطبع الناتج المطلوب؟",
      code: `
function addBonus(mark) {
  return mark + 5;
}
let marks = [10, 20, 30];`,
      output: "15\n25\n35",
      codeOptions: true,
      options: [
        `
for (let i = 0; i < marks.length; i++) {
  console.log(marks[i]);
}`,
        `
for (let i = 0; i < marks.length; i++) {
  console.log(addBonus(i));
}`,
        `
for (let i = 0; i < marks.length; i++) {
  console.log(addBonus(marks[i]));
}`,
        `
for (let i = 1; i < marks.length; i++) {
  console.log(addBonus(marks[i]));
}`,
      ],
      answer: 2,
      explain: "نرسل كل عنصر `marks[i]` للدالة فتزود عليه `5`. إرسال `i` يرسل رقم الخانة وليس الدرجة.",
    },
  ],
};

return QUESTIONS;
})();
