import { readFileSync } from 'node:fs'

type Button = string

const buttons: Button[] = readFileSync(new URL("./input.txt", import.meta.url), "utf8")
  .trim().matchAll(/(\[(.+?)])+/g).map(m => m[2]).toArray()

class Microwave {
  #value: number

  constructor(value: number = 0) {
    this.#value = value
  }

  press(button: Button) {
    if (button === 'oct') {
      this.#value = parseInt(this.#value.toString(8), 10)

      return
    }

    const convert = button.match(/(\d+)->(\d+)/)
    if (convert) {
      this.#value = parseInt(this.#value.toString().replaceAll(convert[1], convert[2]), 10)

      return
    }

    if (button === 'bksp') {
      button = '/10'
    }

    const first = button[0]
    if (['/', '*'].includes(first)) {
      const factor = parseInt(button.slice(1), 10)
      this.#value = first == '/' ? Math.floor(this.#value / factor) : this.#value * factor

      return
    }

    this.#value = parseInt(this.#value.toString() + button, 10)
  }

  get value() {
    return this.#value
  }
}


function recurse(value: number = 0, depth = 1): number[] {
  return buttons.map(button => {
    const m = new Microwave(value)
    m.press(button)

    if (depth < 3) {
      return recurse(m.value, depth + 1)
    } else {
      return m.value
    }
  }).flat()
}

const part1 = Array.from(new Set<number>(recurse())).reduce((acc, curr) => acc + curr, 0)

const found = new Set<number>()

function recurse2(value: number = 0) {
  const newNumbers = new Set<number>()

  buttons.forEach(button => {
    const m = new Microwave(value)
    m.press(button)

    if (m.value > 9999) {
      return
    }

    const exists = found.has(m.value)
    found.add(m.value)

    if (!exists) {
      newNumbers.add(m.value)
    }
  })

  Array.from(newNumbers).forEach(num => recurse2(num))
}

recurse2()
const part2 = Array.from(found).reduce((acc, curr) => acc + curr, 0)

console.log(part1, part2)