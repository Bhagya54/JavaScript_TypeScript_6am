let config={}
config.browser="chrome"
config.timeout=3000
config.testname="Login Test"
console.log(config)

//if my browser points to chrome > Execute the testcase
if(config.browser==="chrome"){
    console.log("Execute the testcase")
}

delete config.browser
console.log(config)