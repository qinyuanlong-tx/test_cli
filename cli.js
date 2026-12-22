#!/usr/bin/env node
'use strict';

const USAGE = `Usage:
  greet <name> [--shout]   Print a greeting for <name>
  greet [--shout]          Print a greeting for "world"
  greet --help             Show this help message

Examples:
  greet Ada                -> Hello, Ada!
  greet                    -> Hello, world!
  greet Ada --shout        -> HELLO, ADA!
`;

function main(argv) {
  const args = argv.slice();
  const shoutIndex = args.indexOf('--shout');
  const shout = shoutIndex !== -1;
  if (shout) {
    args.splice(shoutIndex, 1);
  }

  if (args.includes('--help') || args.includes('-h')) {
    process.stdout.write(USAGE);
    return 0;
  }

  if (args.length === 0) {
    process.stdout.write(USAGE);
    return 0;
  }

  const command = args[0];

  if (command === 'greet') {
    const name = args.slice(1).join(' ') || 'world';
    let message = `Hello, ${name}!`;
    if (shout) {
      message = message.toUpperCase();
    }
    process.stdout.write(`${message}\n`);
    return 0;
  }

  process.stderr.write(`Unknown command: ${command}\n`);
  process.stderr.write(USAGE);
  return 1;
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { main, USAGE };
