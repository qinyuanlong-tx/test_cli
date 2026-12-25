#!/usr/bin/env node
'use strict';

const fs = require('node:fs');

const USAGE = [
  'Usage: wclite <file>',
  '       node cli.js <file>',
  '       node cli.js --help',
  '',
  'Print line, word, and character counts for a text file.',
  'Output format: <lines> <words> <chars> <file>',
  '',
  'Options:',
  '  -h, --help    Show this help message and exit',
  '',
].join('\n');

/**
 * Compute line, word, and character counts for a string.
 *
 * - lines: number of newline characters, plus one when the content is
 *   non-empty and does not end with a newline (so the trailing partial
 *   line is counted).
 * - words: number of non-empty tokens separated by whitespace.
 * - chars: JavaScript string length (UTF-16 code units).
 *
 * @param {string} text
 * @returns {{ lines: number, words: number, chars: number }}
 */
function countStats(text) {
  let lines = 0;
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '\n') lines += 1;
  }
  if (text.length > 0 && !text.endsWith('\n')) lines += 1;

  const trimmed = text.trim();
  const words = trimmed.length === 0 ? 0 : trimmed.split(/\s+/).length;

  return { lines, words, chars: text.length };
}

/**
 * Run the CLI.
 *
 * @param {string[]} argv Arguments after `node cli.js` (no node/script entries).
 * @param {{ stdout?: { write: Function }, stderr?: { write: Function }, readFile?: Function }} [io]
 * @returns {number} Process exit code.
 */
function main(argv, io = {}) {
  const stdout = io.stdout || process.stdout;
  const stderr = io.stderr || process.stderr;
  const readFile = io.readFile || ((file) => fs.readFileSync(file, 'utf8'));

  if (argv.length === 0 || argv.includes('--help') || argv.includes('-h')) {
    stdout.write(USAGE);
    return 0;
  }

  if (argv[0] === '--') argv = argv.slice(1);
  if (argv.length !== 1) {
    stderr.write('wclite: expected exactly one file argument\n\n');
    stderr.write(USAGE);
    return 1;
  }

  const file = argv[0];
  let text;
  try {
    text = readFile(file);
  } catch (err) {
    const reason = err && err.message ? err.message : String(err);
    stderr.write(`wclite: cannot read '${file}': ${reason}\n`);
    return 1;
  }

  const { lines, words, chars } = countStats(text);
  stdout.write(`${lines} ${words} ${chars} ${file}\n`);
  return 0;
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { countStats, main, USAGE };
