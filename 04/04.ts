import { readFileSync } from 'node:fs'

const barcodes: string[][] = readFileSync(new URL("./input.txt", import.meta.url), "utf8")
  .trim().split("\n").map(line => line.trim().split(""))

function parseBarcode(barcode: string[]): number {
  const patterns: string[][] = []

  for (let i = 1; i < barcode.length; i++) {
    const currentChar = barcode[i]
    patterns[i] = barcode.slice(0, i)

    // Patterns are safe
    if (currentChar === '?') {
      continue
    }

    for (let p in patterns) {
      const index: number = parseInt(p, 10)
      const patternChar = patterns[p][i % index]

      if (currentChar === patternChar || patternChar === '?') {
        patterns[p][i % index] = currentChar
      } else {
        delete patterns[index]
      }
    }
  }

  const first = Object.keys(patterns)[0]

  if (first) {
    return parseInt(first, 10)
  }

  return barcode.length
}

const part1 = barcodes.reduce((acc, cur) => {
  return acc + parseBarcode(cur)
}, 0)

const part2 = parseBarcode(barcodes.flat())

console.log(part1)
console.log(part2)