const user = {
    name: "John",
    age: 30,
    city: "NY"
}
//const name=user.name;

//const { city, age, name } = user
// console.log(name)
// console.log(age)
// console.log(city)

//rename the variable - destructuring
const { age: ageVal } = user
console.log(ageVal)

//default value - key available -
const { countryName = "USA" } = user
console.log(countryName)

const { city = "Tokyo" } = user
console.log(city)//NY

const data = {
    user: {
        name: "John",
        address: {
            city: "NYC"
        }
    }
}

console.log(data.user.address.city)
console.log(data.user)