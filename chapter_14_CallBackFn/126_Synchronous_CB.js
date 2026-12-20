let testResults=["pass","fail","skip"]
//synchronous in nature - runs one by one
testResults.forEach((result,index)=>{
    console.log(`Test# ${index} -> status: ${result}`)
})