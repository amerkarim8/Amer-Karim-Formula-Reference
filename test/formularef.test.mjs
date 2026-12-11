import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const F = require("../lib.js");

test("every formula in the chart is complete and every chapter exists", () => {
  const v = F.validate();
  assert.ok(v.count >= 25, "the chart has to be worth searching");
  assert.ok(v.chapters >= 6, "and cover more than one chapter");
});

test("the chapters carry their Arabic names and a count", () => {
  const chapters = F.chapters();
  const mechanics = chapters.find(c => c.key === 'mechanics');
  assert.equal(mechanics.nameAr, 'الميكانيكا');
  assert.ok(mechanics.count > 0, "a chapter with formulas in it");
  assert.equal(chapters.reduce((s, c) => s + c.count, 0), F.all().length, "the counts add up to the whole chart");
  assert.throws(() => F.chapterName('astrology'), /مش معروف/);
});

test("searching finds the formula by its expression, its symbols or its topic", () => {
  assert.ok(F.search('V = I R').some(f => f.id === 'ohm'), "by the expression");
  assert.ok(F.search('المقاومة').some(f => f.id === 'ohm'), "by an Arabic symbol name");
  assert.ok(F.search('الاحتكاك').some(f => f.id === 'friction'), "by the topic");
  assert.ok(F.search('chemistry').length > 0, "by the chapter key");
  assert.equal(F.search('').length, F.all().length, "an empty search returns everything");
});

test("searching for something that is not there returns nothing, not a near miss", () => {
  assert.deepEqual(F.search('entropy of the universe'), []);
});

test("a chapter can be listed on its own", () => {
  const chemistry = F.byChapter('chemistry');
  assert.ok(chemistry.length >= 5);
  assert.ok(chemistry.every(f => f.chapter === 'chemistry'));
});

test("a single formula comes back by id, and an unknown id is refused", () => {
  const ohm = F.byId('ohm');
  assert.equal(ohm.expr, 'V = I R');
  assert.equal(ohm.unit, 'V');
  assert.throws(() => F.byId('nope'), /مفيش قانون/);
});

test("the copies handed out cannot change the chart", () => {
  const list = F.all();
  list[0].expr = 'tampered';
  assert.notEqual(F.all()[0].expr, 'tampered', "the chart itself is untouched");
});