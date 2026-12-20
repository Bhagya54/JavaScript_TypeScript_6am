let testMatrix = [
    ["login", "pass", 200],
    ["checkout", "fail", 404],
    ["search", "pass", 204],
]

//how many testcases are executed??
console.log("Total Tests:" + testMatrix.length)

//how many testcases are passed??
let passedCount = 0;
for (let i = 0; i < testMatrix.length; i++) {
    for (let j = 0; j < testMatrix[i].length; j++) {
        if (testMatrix[i][j] === 'pass') {
            passedCount += 1
        }
    }
}

console.log("Passed Count:", passedCount)

//how many testcases are failed??
let failedCount = 0;
for (let i = 0; i < testMatrix.length; i++) {
    for (let j = 0; j < testMatrix[i].length; j++) {
        if (testMatrix[i][j] === 'fail') {
            failedCount += 1
        }
    }
}

console.log("Failed Count:", failedCount)

//for..of
for (let row of testMatrix) {
    for (let col of row) {
        process.stdout.write(col + " ")
    }
    console.log()
}

//for..each
console.log("Using for..each")
testMatrix.forEach((row)=>{
    row.forEach((cell)=>{
        process.stdout.write(cell + " ")
    })
    console.log()
})