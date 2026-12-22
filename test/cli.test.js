'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const CLI = path.join(__dirname, '..', 'cli.js');
const pkg = require('../package.json');

function run(args) {
  return spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8' });
}

test('greet <name> prints Hello, <name>!', () => {
  const result = run(['greet', 'Ada']);
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Hello, Ada!\n');
  assert.equal(result.stderr, '');
});

test('greet without name prints Hello, world!', () => {
  const result = run(['greet']);
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'Hello, world!\n');
  assert.equal(result.stderr, '');
});

test('greet <name> --shout uppercases output', () => {
  const result = run(['greet', 'Ada', '--shout']);
  assert.equal(result.status, 0);
  assert.equal(result.stdout, 'HELLO, ADA!\n');
  assert.equal(result.stderr, '');
});

test('--shout works anywhere in the arguments', () => {
  const before = run(['--shout', 'greet', 'Ada']);
  assert.equal(before.status, 0);
  assert.equal(before.stdout, 'HELLO, ADA!\n');

  const middle = run(['greet', '--shout', 'Ada']);
  assert.equal(middle.status, 0);
  assert.equal(middle.stdout, 'HELLO, ADA!\n');

  const noName = run(['greet', '--shout']);
  assert.equal(noName.status, 0);
  assert.equal(noName.stdout, 'HELLO, WORLD!\n');
});

test('--help prints usage including greet usage and exits 0', () => {
  const result = run(['--help']);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /greet/);
  assert.match(result.stdout, /Usage/i);
  assert.equal(result.stderr, '');
});

test('no arguments prints usage and exits 0', () => {
  const result = run([]);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /greet/);
  assert.match(result.stdout, /Usage/i);
  assert.equal(result.stderr, '');
});

test('unknown command prints error to stderr and exits non-zero', () => {
  const result = run(['frobnicate']);
  assert.notEqual(result.status, 0);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /Unknown command: frobnicate/);
});

test('package.json bin maps greet to cli.js and cli.js is executable with shebang', () => {
  assert.equal(pkg.bin.greet, 'cli.js');
  const source = fs.readFileSync(CLI, 'utf8');
  assert.ok(source.startsWith('#!/usr/bin/env node\n'));
  if (process.platform !== 'win32') {
    const mode = fs.statSync(CLI).mode;
    assert.ok((mode & 0o111) !== 0, 'cli.js should have executable permission');
  }
});
