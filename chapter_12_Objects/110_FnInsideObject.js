const calculator = {
    a: 70,
    b: 20,
    add() {
        return this.a + this.b
    },
    sub() {
        return this.a - this.b
    },
    mul() {
        return this.a * this.b
    },
    div() {
        return this.a / this.b
    }
}

console.log(calculator.add())
console.log(calculator.sub())
console.log(calculator.mul())
console.log(calculator.div())