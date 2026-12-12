let obj1={a:1,b:2}
let obj2={c:3,d:4}
let mixObj ={...obj1,...obj2}
console.log(mixObj)
//{ a: 1, b: 2, c: 3, d: 4 }

//Normal way:
console.log(mixObj.b)
console.log(mixObj["b"])

//destructure
const {b} = mixObj
console.log(b)
