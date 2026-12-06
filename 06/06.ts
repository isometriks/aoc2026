import { readFileSync } from 'node:fs'

type Pieces = Map<string, Set<string>>

function ensure(from: string) {
  if (!nodes.has(from)) {
    nodes.set(from, new Set<string>())
  }
}

function add(from: string, to: string[]) {
  ensure(from)
  to.forEach(v => nodes.get(from).add(v))

  for (const r of to) {
    ensure(r)
    nodes.get(r).add(from)
  }
}

const nodes: Pieces = new Map()
readFileSync(new URL("./input.txt", import.meta.url), "utf8")
  .trim().split("\n").map(l => {
    const [from, to] = l.trim().split("-")

    add(from, to.split(","))
  })


function filterMap(map: Pieces, fn): Pieces {
  return new Map(
    Array.from(map).filter(([_, v]) => fn(v.size))
  )
}

const [corners, edges, middles] = [
  filterMap(nodes, (v) => v == 2),
  filterMap(nodes, (v) => v == 3),
  filterMap(nodes, (v) => v == 4),
]

function distanceTo(from: string, to: Pieces, allowed: Pieces): [number, string] {
  const seen = new Set([from])
  let frontier = [from]
  let shortest = []

  for (let dist = 1; frontier.length; dist++) {
    const next: string[] = []
    for (const id of frontier) {
      for (const n of nodes.get(id)!) {
        if (to.has(n)) {
          return [dist, n]
        }
        if (allowed.has(n) && !seen.has(n)) {
          seen.add(n)
          next.push(n)
        }
      }
    }
    frontier = next
  }
  return [Infinity, '']
}

const width = Math.sqrt(nodes.size)
const maxDistance = Math.floor(width / 2)

const part1 = Array.from(middles).find(([k, v]) => {
  return distanceTo(k, edges, middles)[0] === maxDistance
})

console.log(part1)

const coords = [
  [1, 47, 30],
  [2, 29, 59],
  [3, 56, 35],
]

const coordsDistance = [
  distanceTo('2026', new Map([['1', nodes.get('1')]]), nodes),
  distanceTo('2026', new Map([['2', nodes.get('2')]]), nodes),
  distanceTo('2026', new Map([['3', nodes.get('3')]]), nodes),
].map(v => v[0]).sort((a, b) => a - b)

for (let x = 0; x <= width*5; x++) {
  for (let y = 0; y <= width*5; y++) {
    const cordsMatch = coords.map(([i, cx, cy]) => {
      return Math.abs(cx - x) + Math.abs(cy - y)
    }).sort((a, b) => a - b)

    if (cordsMatch.every((v, i) => v == coordsDistance[i])) {
      console.log(cordsMatch, "==", coordsDistance, x, y)
    }
  }
}