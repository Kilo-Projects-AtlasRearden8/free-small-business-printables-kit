import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), "utf8");
}

function exists(file) {
  return fs.existsSync(path.join(ROOT, file));
}

const FORMS = [
  "invoice.html",
  "expense-log.html",
  "client-tracker.html",
  "pricing-worksheet.html",
];

test("all expected kit files exist", () => {
  for (const f of FORMS) assert.ok(exists(f), `${f} missing`);
  assert.ok(exists("invoice.md"), "invoice.md missing");
  assert.ok(exists("expense-log.md"), "expense-log.md missing");
  assert.ok(exists("client-tracker.md"), "client-tracker.md missing");
  assert.ok(exists("pricing-worksheet.md"), "pricing-worksheet.md missing");
  assert.ok(exists("README.md"), "README.md missing");
  assert.ok(exists("LICENSE"), "LICENSE missing");
  assert.ok(exists("idea.md"), "idea.md missing");
});

for (const form of FORMS) {
  test(`${form} is printable and fillable`, () => {
    const html = read(form);
    assert.ok(html.includes("<!DOCTYPE html>"), `${form} is HTML`);
    assert.ok(/<form|<input|<textarea|<select|contenteditable|class="blank"/.test(html), `${form} has fillable fields`);
    assert.ok(/@media print/.test(html), `${form} has print styles`);
    assert.ok(/8\.5in|letter/.test(html), `${form} is US Letter`);
    assert.ok(/Asdale Dynamics, LLC/.test(html), `${form} credits Asdale Dynamics, LLC`);
    assert.ok(!/\b(TODO|FIXME|lorem ipsum|stub)\b|placeholder content|example\.com|your (text|name|email|phone|business) here/i.test(html), `${form} has no stubs/placeholders`);
    assert.ok(/no account|No account/.test(html), `${form} advertises no account needed`);
    assert.ok(/Ctrl\+P|Cmd\+P/.test(read(form.replace(".html", ".md"))), `${form} .md mentions print shortcut`);
  });
}

test("README has Usage section with copy-paste commands", () => {
  const readme = read("README.md");
  assert.ok(/^## Usage/m.test(readme), "README has Usage section");
  assert.ok(/open invoice\.html|python3 -m http\.server/.test(readme), "README has copy-paste commands");
  assert.ok(/Asdale Dynamics, LLC/.test(readme), "README credits Asdale Dynamics, LLC");
  assert.ok(/MIT License/.test(readme), "README mentions MIT license");
});

test("LICENSE has exact copyright line", () => {
  const license = read("LICENSE");
  assert.ok(license.includes("MIT License"), "LICENSE is MIT");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE has exact copyright line",
  );
});

test("no stubs, TODOs, or placeholders anywhere", () => {
  const files = FORMS.concat(["README.md", "LICENSE", "idea.md", ...FORMS.map((f) => f.replace(".html", ".md"))]);
  for (const f of files) {
    const c = read(f);
    assert.ok(!/\b(TODO|FIXME|lorem ipsum|stub)\b|placeholder content|example\.com|your (text|name|email|phone|business) here/i.test(c), `${f} contains placeholder text`);
  }
});

test("idea.md has required labeled lines and verdict", () => {
  const idea = read("idea.md");
  for (const label of ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:", "VERDICT:"]) {
    assert.ok(new RegExp(`^${label}`, "m").test(idea), `idea.md missing ${label}`);
  }
  assert.ok(/VERDICT: BUILD/.test(idea), "idea.md verdict must be BUILD");
});
