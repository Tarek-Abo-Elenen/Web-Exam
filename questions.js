/* بيجمع القسمين. عدّل الأسئلة في questions-lessons.js و questions-mixed.js */
const QUESTIONS = {};
for (const [section, bank] of [["lessons", LESSON_QUESTIONS], ["mixed", MIXED_QUESTIONS]])
  for (const [level, list] of Object.entries(bank)) QUESTIONS[`${section}_${level}`] = list;
