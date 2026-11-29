let str = "    Hello World!    "
console.log(str.trim())
console.log(str.trimStart())
console.log(str.trimEnd())

console.log(str.toLowerCase())
console.log(str.toUpperCase())

let msg = "Test:FAIL.Retry:FAIL"
console.log(msg.replace('FAIL', 'PASS'))//first occurance
console.log(msg.replaceAll('FAIL', 'PASS'))//all occurances
console.log(msg.replace(/FAIL/g, "PASS"))

let url = "https://app.vwo.com?env=qa"
console.log(url.replace(/qa/g, "prod"))

//concat
console.log("Hello".concat(" World"))
console.log("Hello"+" World")

//split
let res="pass:fail:skip"
//["pass","fail","skip"]
let resArr=res.split(":")
console.log(resArr)

//join()
let s="test:login:pass"
let sArr=s.split(":")//["test","login","pass"]
console.log(sArr.join("_"))//test_login_pass

let part=["2026","11","29"]
console.log(part.join("-"))