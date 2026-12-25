# wclite

Zero-dependency Node.js CLI that prints line, word, and character counts for a text file.

## Requirements

- Node.js >= 18

## Usage

```sh
node cli.js <file>
node cli.js --help
```

No arguments (or `--help` / `-h`) prints usage and exits with code `0`.

Example:

```sh
$ node cli.js test/fixtures/no-trailing-newline.txt
2 5 23 test/fixtures/no-trailing-newline.txt
```

The output format is:

```
<lines> <words> <chars> <file>
```

- **lines**: number of newline characters (`\n`), plus one if the file is non-empty and does not end with a newline (the last unterminated line is counted).
- **words**: number of non-empty tokens separated by whitespace.
- **chars**: JavaScript string length (`String#length`, UTF-16 code units).

If the file does not exist or cannot be read, an error is written to stderr and the exit code is non-zero.

## Install as a command

```sh
npm link
wclite README.md
```

The `wclite` bin is declared in `package.json` and points to `cli.js`.

## Tests

```sh
npm test
```

Tests use only Node.js built-in modules (`node:test`, `node:assert`).
