# tiny-spreadsheet-01

A tiny spreadsheet formula engine in a single TypeScript file (`main.ts`, 48 lines, no dependencies).

It reads workbooks in a simple tab-separated format, evaluates every formula cell, and writes the computed values back out — including Excel-style error codes and circular-reference detection.

## What it supports

- Cell references and ranges (`A1`, `$B$2`, `A1:B10`), arithmetic (`+ - * / ^ %`), concatenation (`&`), and comparisons (`= <> < > <= >=`)
- Functions: `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `IF`, `VLOOKUP`, `INDEX`, `MATCH`, `CONCAT`, `LEFT`, `RIGHT`, `LEN`, `DATE`, `YEAR`, `MONTH`, `DAY`
- Excel error values: `#VALUE!`, `#DIV/0!`, `#NUM!`, `#N/A`, `#REF!`, `#NAME?`, `#CIRC!`
- Numbers, percentages, booleans (`TRUE`/`FALSE`), quoted strings, and Excel serial dates

## Input / output

Set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` (defaults `/input` and `/output`). Each subdirectory of the input is one workbook containing `workbook.txt`, one cell per line as `REF<TAB>content`, where content starting with `=` is a formula:

```
A1	10
A2	20
A3	=SUM(A1:A2)
B1	=VLOOKUP("apple",A5:B8,2,FALSE)
```

For each workbook it writes `values.txt` in the matching output subdirectory, one `REF<TAB>value` line per formula cell.

## Run

```sh
MAKEFUN_INPUT_DIR=./input MAKEFUN_OUTPUT_DIR=./output node main.ts
```

Requires a Node.js version with native TypeScript support (or strip types first). No network access, no dependencies.

## License

MIT — see `LICENSE`.
