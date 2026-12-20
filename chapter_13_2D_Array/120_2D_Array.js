let scores = [
    [10, 20, 30],
    [60, 40, 70],
    [90, 80, 20],
]

//calculate the row sum of 2D array - o/p: [60,170,180]
let rowSum = scores.map(row => row.reduce((a, b) => a + b))
console.log("Row Sum:", rowSum)

//Diagonal Sum
let leftDiagonalSum = 0;
let rightDiagonalSum = 0;
for (let i = 0; i < scores.length; i++) {
    for (let j = 0; j < scores[i].length; j++) {
        if (i === j) {
            leftDiagonalSum += scores[i][j]//0+10=10+40=50+10=60
        }
        else if (i + j === scores.length - 1) {
            rightDiagonalSum += scores[i][j]//0+30=30+90=120
        }
    }
}

console.log("Left diagonal sum:", leftDiagonalSum)
console.log("Right diagonal sum:", rightDiagonalSum)

console.log("Total diagonal sum:", leftDiagonalSum + rightDiagonalSum)

//multiple by 2 each value
let arr = [
    [2, 3, 4],
    [4, 6, 8]
]
let doubleArr = arr.map(row => row.map(c => c * 2))
console.log(doubleArr)
