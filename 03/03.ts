import {readFileSync} from 'node:fs'

type tree = '#'
type ground = '.'
type space = tree | ground

function isMap(char: string): char is space {
  return ['#', '.'].includes(char as space)
}

function isTree(char: string): char is tree {
  return char === '#'
}

function isGround(char: string): char is ground {
  return char === '.'
}

const layout: space[][] = readFileSync(new URL("./input.txt", import.meta.url), "utf8")
  .trim().split("\n").map(line => line.split("").filter(isMap))

class Grid {
  #grid: space[][]

  constructor(grid: space[][]) {
    this.#grid = grid
  }

  * iterate(): Generator<[number, number, space]> {
    for (let y = 0; y < this.#grid.length; y++) {
      for (let x = 0; x < this.#grid[y].length; x++) {
        yield [x, y, this.#grid[y][x]]
      }
    }
  }

  get(x: number, y: number): space {
    return this.#grid[y][x]
  }

  inBounds(x: number, y: number): boolean {
    return x >= 0 && y >= 0 && x < this.#grid[0].length && y < this.#grid.length
  }

  isTree(x: number, y: number): boolean {
    if (!this.inBounds(x, y)) return false

    return isTree(this.get(x, y))
  }

  isGround(x: number, y: number): boolean {
    if (!this.inBounds(x, y)) return true

    return isGround(this.get(x, y))
  }

  * nextTrees(x: number, y: number): Generator<number> {
    for (let offset = x + 1; offset < this.#grid[y].length; offset++) {
      if (this.isTree(offset, y)) {
        yield offset - x
      }
    }
  }

  * nextRotateTrees(x: number, y: number): Generator<[number, number]> {
    const rX = this.#grid[y].length - x
    const rY = this.#grid.length - y

    for (let offX = 1; offX < rX; offX++) {
      for (let offY = 0; offY < (rY - offX); offY++) {
        if (this.isTree(x + offX, y + offY)) {
          yield [offX, offY]
        }
      }
    }
  }
}

let part1 = 0
let part2 = 0

const grid = new Grid(layout)

for (const [x, y, space] of grid.iterate()) {
  if (grid.isGround(x, y)) {
    continue
  }

  for (const edgeWidth of grid.nextTrees(x, y)) {
    if (grid.isTree(x, y + edgeWidth) && grid.isTree(x + edgeWidth, y + edgeWidth)) {
      part1++
    }
  }

  for (const [offX, offY] of grid.nextRotateTrees(x, y)) {
    if (
      grid.isTree(x - offY, y + offX) &&
      grid.isTree(x + offX - offY, y + offY + offX)
    ) {
      part2++
    }
  }
}

console.log(part1)
console.log(part2)