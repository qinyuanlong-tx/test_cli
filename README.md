# test_cli

A zero-dependency Node.js CLI providing a `greet` command.

## Requirements

- Node.js 18 or newer (no third-party dependencies)

## Installation

```sh
# Run directly from the repository
node cli.js greet Ada

# Or install the `greet` command globally from this directory
npm install -g .
```

After installing globally:

```sh
greet Ada
```

## Usage

```
Usage:
  greet <name> [--shout]   Print a greeting for <name>
  greet [--shout]          Print a greeting for "world"
  greet --help             Show this help message
```

### Examples

```sh
$ node cli.js greet Ada
Hello, Ada!

$ node cli.js greet
Hello, world!

$ node cli.js greet Ada --shout
HELLO, ADA!

$ node cli.js greet --shout Ada
HELLO, ADA!

$ node cli.js --help
Usage:
  greet <name> [--shout]   Print a greeting for <name>
  ...

$ node cli.js
Usage:
  ...
```

`--shout` may appear in any position. `--help` (or `-h`) and running with no
arguments print the usage message and exit with code `0`. Unknown commands
print an error to `stderr` and exit with code `1`.

## Testing

```sh
npm test
```

The tests use Node.js's built-in test runner and cover all commands and exit
codes.
