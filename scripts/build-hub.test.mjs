import test from 'node:test';
import assert from 'node:assert/strict';
import { sortProjectsNewestFirst } from './build-hub.mjs';
import { PROJECTS } from '../projects.registry.mjs';

test('首页卡片按日期倒序排列，最新实验在前', () => {
  const before = PROJECTS.map((p) => p.id);
  const sorted = sortProjectsNewestFirst(PROJECTS);
  assert.equal(sorted.length, PROJECTS.length);
  // 不修改原数组
  assert.deepEqual(PROJECTS.map((p) => p.id), before);
  // 日期非递增
  for (let i = 1; i < sorted.length; i++) {
    assert.ok(
      String(sorted[i - 1].date) >= String(sorted[i].date),
      `第 ${i} 张卡片日期顺序错误: ${sorted[i - 1].date} -> ${sorted[i].date}`
    );
  }
  // 最新实验在第一张：日期最大；同一最新日期取注册表中最后登记的条目
  const newestDate = PROJECTS.map((p) => String(p.date || '')).sort().at(-1);
  const expectedFirst = PROJECTS.filter((p) => String(p.date) === newestDate).at(-1).id;
  assert.equal(sorted[0].id, expectedFirst);
  assert.equal(sorted[0].date, newestDate);
  // 最旧实验在最后（两个 2026-10-19 中注册表靠后的排前面）
  assert.equal(sorted.at(-1).date, '2026-10-19');
  assert.equal(sorted.at(-1).id, PROJECTS.find((p) => p.date === '2026-10-19').id);
});

test('同日期实验按注册表倒序保持稳定', () => {
  const same = [
    { id: 'a', date: '2026-12-07' },
    { id: 'b', date: '2026-12-07' },
    { id: 'c', date: '2026-12-07' },
  ];
  assert.deepEqual(
    sortProjectsNewestFirst(same).map((p) => p.id),
    ['c', 'b', 'a']
  );
  // 排序不修改入参
  assert.deepEqual(same.map((p) => p.id), ['a', 'b', 'c']);
});

test('缺少日期字段时仍返回全部项目而不崩溃', () => {
  const sorted = sortProjectsNewestFirst([
    { id: 'old', date: '2026-01-01' },
    { id: 'none' },
    { id: 'new', date: '2026-12-01' },
  ]);
  assert.equal(sorted.length, 3);
  assert.equal(sorted[0].id, 'new');
  assert.equal(sorted[1].id, 'old');
  // 无日期的项目视为最旧，排在最后
  assert.equal(sorted.at(-1).id, 'none');
});
