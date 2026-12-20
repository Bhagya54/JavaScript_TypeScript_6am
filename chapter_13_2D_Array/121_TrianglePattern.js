const process = require("node:process");

/*
*
* *
* * *
* * * *
*/
let n = 6;
for (let i = 1; i <= n; i++) {//i=2
    for (let j = 1; j <= i; j++) {//j=2<=2
        process.stdout.write("* ")
    }
    console.log()
}

/*
1
2 3
4 5 6
7 8 9 10
*/

let count=1;
let m=4;
for(let i=1;i<=m;i++){//i=3
    for(let j=1;j<=i;j++){//j=1<=3
        process.stdout.write(count+" ")
        count++;//3
    }
    console.log()
}