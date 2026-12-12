let a = { status: "pass" }
let b = a;
console.log(a.status)//pass
console.log(b.status)//pass

b.status = "fail"
console.log(a.status)//fail
console.log(b.status)//fail


//Primitive Types: number,string,boolean
let a1 = 10;
let b1 = a1;
console.log(a1)
console.log(b1)

b1 = 20;
console.log(a1)
console.log(b1)

