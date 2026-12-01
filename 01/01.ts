import { readFileSync } from 'node:fs'

const data = readFileSync(new URL("./input.txt", import.meta.url), "utf8")
    .trim().split("\n")
    .map((x: string) => parseInt(x, 10))

const map: Record<string, number> = data.reduce((acc, x, _) => {
    return {
        ...acc,
        [x]: (acc[x] ?? 0) + 1
    }
}, {} as Record<string, number>)

const sorted = Object.entries(map).toSorted((a, b) => a[1] - b[1])
const max3 = sorted.slice(-3).map(e => parseInt(e[0], 10))
const part1 = max3.reduce((acc: number, x: number) => acc * x, 1)

const min3 = sorted.slice(0, 3).map(e => parseInt(e[0], 10))
const part2 = min3.reduce((acc: number, x: number) => acc * x, 1)

console.log(part1)
console.log(part2)