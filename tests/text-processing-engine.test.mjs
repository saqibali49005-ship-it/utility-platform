import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const engine = require("../text-processing-engine.js");

const checks = [];
function test(name, fn) {
  try { fn(); checks.push({name, status:"PASS"}); }
  catch (error) { checks.push({name, status:"FAIL", error:error.message}); }
}
function equal(actual, expected, message) {
  assert.equal(actual, expected, message);
}

test("normalizes CRLF and CR consistently", () => {
  equal(engine.normalizeNewlines("a\r\nb\rc"), "a\nb\nc");
});
test("case conversion preserves multiline boundaries", () => {
  equal(engine.caseConvert("hello WORLD\nSecond line", "title"), "Hello World\nSecond Line");
  equal(engine.caseConvert("Project Status Update", "snake"), "project_status_update");
  equal(engine.caseConvert("HTTP response code", "camel"), "httpResponseCode");
  equal(engine.caseConvert("two words", "constant"), "TWO_WORDS");
});

test("case conversion preserves legacy per-line separators, punctuation and blank lines", () => {
  equal(engine.caseConvert("first line\n\nsecond-line / third_word", "title"),
    "First Line\n\nSecond-Line / Third_Word");
  equal(engine.caseConvert("user profile name\nUTILITY PLATFORM\nhello world from pdf", "camel"),
    "userProfileName\nutilityPlatform\nhelloWorldFromPdf");
  equal(engine.caseConvert(" hello, WORLD!\nA-B_C", "snake"), "hello_world\na_b_c");
  equal(engine.caseConvert("HTTP response code", "camel"), "httpResponseCode");
});

test("case conversion rejects unknown modes", () => {
  assert.throws(() => engine.caseConvert("text", "unknown"), RangeError);
});
test("paragraph mode joins wrapped lines but keeps paragraph boundaries", () => {
  equal(engine.removeLineBreaks("Alpha\nBeta\n\nGamma", {mode:"paragraphs"}), "Alpha Beta\n\nGamma");
});
test("all-line-break mode uses literal custom separator", () => {
  equal(engine.removeLineBreaks("A\nB\nC", {mode:"all", replacement:", "}), "A, B, C");
});
test("duplicate remover respects case and keep-first/last", () => {
  const first = engine.removeDuplicateLines("Apple\napple\nBanana\nApple", {ignoreCase:true, keep:"first"});
  equal(first.text, "Apple\nBanana");
  equal(first.stats.duplicateGroups, 1);
  const last = engine.removeDuplicateLines("Apple\napple\nBanana\nApple", {ignoreCase:true, keep:"last"});
  equal(last.text, "Banana\nApple");
});
test("duplicate-only and unique-only result modes preserve input order", () => {
  equal(engine.removeDuplicateLines("A\nB\nA\nC", {resultMode:"duplicates"}).text, "A\nA");
  equal(engine.removeDuplicateLines("A\nB\nA\nC", {resultMode:"unique"}).text, "B\nC");
});
test("cleaner applies selected rules without deleting paragraphs by default", () => {
  const result = engine.cleanText("  Alpha   \r\n\r\nBeta\t  Gamma \nAlpha   ", {
    trimLines:true, collapseSpaces:true
  });
  equal(result, "Alpha\n\nBeta Gamma\nAlpha");
});
test("cleaner can remove duplicates after normalization", () => {
  equal(engine.cleanText(" Alpha \nAlpha\nBeta", {trimLines:true, removeDuplicateLines:true}), "Alpha\nBeta");
});
test("find and replace handles all, first and whole-word modes", () => {
  const all = engine.findReplace("cat concatenate cat.", "cat", "fox", {wholeWord:true});
  equal(all.text, "fox concatenate fox.");
  equal(all.stats.matches, 2);
  const first = engine.findReplace("cat dog cat", "cat", "fox", {replaceFirst:true});
  equal(first.text, "fox dog cat");
});
test("find and replace escapes literal regex characters", () => {
  equal(engine.findReplace("a+b a+b", "a+b", "sum").text, "sum sum");
});
test("find and replace rejects empty search strings", () => {
  assert.throws(() => engine.findReplace("abc", "", "x"), RangeError);
});
test("pipeline applies transformations in order and reports per-step changes", () => {
  const result = engine.applyPipeline("  Hello   WORLD\nHello   WORLD  ", [
    {type:"clean", options:{trimLines:true,collapseSpaces:true}},
    {type:"duplicates", options:{ignoreCase:true}},
    {type:"case", mode:"snake"}
  ]);
  equal(result.output, "hello_world");
  equal(result.steps.length, 3);
  equal(result.stats.operationsChangedText, 3);
});
test("pipeline rejects unsupported operations and excessive operation counts", () => {
  assert.throws(() => engine.applyPipeline("x", [{type:"upload"}]), RangeError);
  assert.throws(() => engine.applyPipeline("x", Array.from({length:21},()=>({type:"clean"}))), RangeError);
});
test("history supports undo, redo, reset and branch-after-undo", () => {
  const history = engine.createHistory("original");
  history.commit("cleaned");
  history.commit("converted");
  equal(history.undo(), "cleaned");
  equal(history.redo(), "converted");
  history.undo();
  history.commit("alternate");
  equal(history.canRedo, false);
  equal(history.undo(), "cleaned");
  equal(history.reset(), "original");
});
test("history bounds memory by maximum entries", () => {
  const history = engine.createHistory("0", 3);
  history.commit("1"); history.commit("2"); history.commit("3");
  equal(history.size, 3);
  equal(history.undo(), "2");
});
test("diff reports equal, removed and added lines", () => {
  const result = engine.diffLines("alpha\nbeta\ngamma", "alpha\nBETA\ngamma\ndelta");
  assert.equal(result.supported, true);
  assert.deepEqual(result.rows.map(row=>row.type), ["equal","removed","added","equal","added"]);
});
test("diff refuses very large quadratic workloads", () => {
  const result = engine.diffLines(Array(600).fill("a").join("\n"), Array(600).fill("b").join("\n"));
  equal(result.supported, false);
});

const failures = checks.filter(x=>x.status==="FAIL");
for (const check of checks) console.log(check.status + " " + check.name + (check.error ? ": " + check.error : ""));
console.log("\n" + (checks.length - failures.length) + "/" + checks.length + " tests passed");
if (failures.length) process.exitCode = 1;
