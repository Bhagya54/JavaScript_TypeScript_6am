let matrix_2D = [
    [1, 2, 3, 4]
]
console.log("Row Count:", matrix_2D.length)
console.log("Col Count:", matrix_2D[0].length)

let grid = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
]

for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
        process.stdout.write(grid[i][j] + " ")
    }
    console.log()
}

console.log("Using for of")
for (let row of grid) {
    for (let cell of row) {
        process.stdout.write(cell + " ")
    }
    console.log()
}

//10 20 30
//40 50 60
//70 80 90