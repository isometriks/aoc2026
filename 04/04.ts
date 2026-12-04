import { readFileSync } from 'node:fs'

const barcodes: string[][] = readFileSync(new URL("./input.txt", import.meta.url), "utf8")
  .trim().split("\n").map(line => line.trim().split(""))

function parseBarcode(barcode: string[]): number {
  outer: for (let i = 1; i < barcode.length; i++) {
    const pattern = barcode.slice(0, i)

    for (let p = 0; p < barcode.length; p++) {
      if (barcode[p] === '?') continue

      if (['?', barcode[p]].includes(pattern[p % i])) {
        pattern[p % i] = barcode[p]
      } else {
        continue outer
      }
    }

    return pattern.length
  }

  return barcode.length
}

const part1 = barcodes.reduce((acc, cur) => {
  return acc + parseBarcode(cur)
}, 0)

const part2 = parseBarcode(barcodes.flat())

console.log(part1)
console.log(part2)