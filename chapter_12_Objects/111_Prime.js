const prime = {
    n: 10,
    isPrime() {
        let num = this.n
        for (let i = 2; i < num; i++) {
            if (num % i === 0) {
                return "Not Prime"
            }
        }

        return "Prime"
    }
}

console.log(`Is ${prime.n} a prime?? ${prime.isPrime()}`)