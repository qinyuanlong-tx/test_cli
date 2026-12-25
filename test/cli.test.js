'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');

const CLI = path.join(__dirname, '..', 'cli.js');
const FIXTURES = path.join(__dirname, 'fixtures');

function run(args) {
  return spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8' });
}

function fixture(name) {
  return path.join(FIXTURES, name);
}

test('counts an empty file', () => {
  const res = run([fixture('empty.txt')]);
  assert.equal(res.status, 0);
  assert.equal(res.stderr, '');
  assert.equal(res.stdout, `0 0 0 ${fixture('empty.txt')}\n`);
});

test('counts a single line ending with a newline', () => {
  const res = run([fixture('one-line.txt')]);
  assert.equal(res.status, 0);
  assert.equal(res.stdout, `1 1 6 ${fixture('one-line.txt')}\n`);
});

test('counts the last line when it has no trailing newline', () => {
  const res = run([fixture('no-trailing-newline.txt')]);
  assert.equal(res.status, 0);
  assert.equal(res.stdout, `2 5 23 ${fixture('no-trailing-newline.txt')}\n`);
});

test('splits words on mixed whitespace and ignores blank lines', () => {
  const res = run([fixture('mixed-whitespace.txt')]);
  assert.equal(res.status, 0);
  assert.equal(res.stdout, `3 3 23 ${fixture('mixed-whitespace.txt')}\n`);
});

test('counts characters using JavaScript string length', () => {
  const res = run([fixture('unicode.txt')]);
  assert.equal(res.status, 0);
  assert.equal(res.stdout, `1 3 12 ${fixture('unicode.txt')}\n`);
});

test('prints usage and exits 0 with --help', () => {
  const res = run(['--help']);
  assert.equal(res.status, 0);
  assert.equal(res.stderr, '');
  assert.match(res.stdout, /usage/i);
  assert.match(res.stdout, /wclite/);
});

test('prints usage and exits 0 with no arguments', () => {
  const res = run([]);
  assert.equal(res.status, 0);
  assert.equal(res.stderr, '');
  assert.match(res.stdout, /usage/i);
});

test('reports missing files on stderr with non-zero exit code', () => {
  const missing = fixture('does-not-exist.txt');
  const res = run([missing]);
  assert.notEqual(res.status, 0);
  assert.equal(res.stdout, '');
  assert.notEqual(res.stderr.trim(), '');
  assert.match(res.stderr, /cannot read/);
});

test('reports unreadable paths (directory) on stderr with non-zero exit code', () => {
  const res = run([FIXTURES]);
  assert.notEqual(res.status, 0);
  assert.equal(res.stdout, '');
  assert.notEqual(res.stderr.trim(), '');
});

test('reports wrong argument count on stderr with non-zero exit code', () => {
  const res = run([fixture('one-line.txt'), fixture('empty.txt')]);
  assert.notEqual(res.status, 0);
  assert.equal(res.stdout, '');
  assert.match(res.stderr, /expected exactly one file/);
});

test('package.json declares the wclite bin pointing to cli.js', () => {
  const pkg = JSON.parse(
    fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'),
  );
  assert.equal(pkg.bin.wclite, 'cli.js');
  assert.equal(pkg.dependencies, undefined);
  assert.equal(typeof pkg.scripts.test, 'string');
});
