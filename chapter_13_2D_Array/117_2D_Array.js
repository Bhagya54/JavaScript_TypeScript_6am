//Single Dimensional Array
let arr_val = [12, 34, 56]
// for(let i=0;i<arr_val.length;i++){
//     console.log(arr_val[i])
// }

let grid = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

//console.log(grid[0][0])

let rowCount = grid.length
console.log("Row Count:", rowCount)

let colCount = grid[2].length
console.log("Col Count:", colCount)

for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
        console.log(grid[r][c])
    }
    console.log()
}
