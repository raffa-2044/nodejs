let o = process.argv[2]
let a = process.argv[3]
let b = process.argv[4]

let x = parseFloat(a)
let y = parseFloat(b)
let r

if (o === "add") {
  r = x + y
} else if (o === "sub") {
  r = x - y
} else if (o === "mul") {
  r = x * y
} else if (o === "div") {
  if (y === 0) {
    r="errore"
  } else {
    r = x / y
  }
} else {
  r = "?"
}

console.log(r)

