import { readFileSync } from 'node:fs'

const ROYGBV = ['r', 'o', 'y', 'g', 'b', 'v'] as const
const TOTAL = ROYGBV.length
type roygbv = typeof ROYGBV[number]

function isRoygbv(char: string): char is roygbv {
    return ROYGBV.includes(char as roygbv)
}

const data: roygbv[] = readFileSync(new URL("./input.txt", import.meta.url), "utf8")
    .trim().split("").filter(isRoygbv)

const lookup = ROYGBV.reduce<Record<roygbv, number>>((acc, char, i) => {
    return { ...acc, [char]: i }
}, {} as Record<roygbv, number>)

const move = (position: number, color: roygbv) => {
    const add = (TOTAL - ((position % TOTAL) - lookup[color])) % TOTAL

    return position + (add === 0 ? 6 : add)
}

const part1 = data.reduce<number>(move, 0)

const SORTED = [ROYGBV[0], ...ROYGBV.slice(1).reverse()]
const part2 = SORTED.reduce((totalPosition, currentColor) => {
    return data.filter(c => c === currentColor).reduce<number>(move, totalPosition)
}, 0)

console.log(part1)
console.log(part2)