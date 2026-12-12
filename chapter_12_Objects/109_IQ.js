const user = {
    name: "John",
    age: 30,
    "email id": "john@example.com"
}

console.log(user.name)
console.log(user.age)
console.log(user["age"])
console.log(user["email id"])

//Dynamic property access
let ageValue="age";
console.log(user[ageValue])

//Add/Modify 
user.city="NYE"
user.age=70;
console.log(user)