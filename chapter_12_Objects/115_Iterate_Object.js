const user={name:"John",age:12}

//['name','age'] - 

//user["name"]

//Using for of
for(let key of Object.keys(user)){
    console.log(`Key: ${key}, value:${user[key]}`)
}

//Using for in
for(let key in user){
    console.log(`Key: ${key}, value:${user[key]}`)
}