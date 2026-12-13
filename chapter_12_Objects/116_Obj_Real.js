require('dotenv').config()
const config = {
    //base urls
    baseUrl: "http://localhost:3000",
    apiBaseUrl: "http://localhost:3000/api",

    testUser: {
        username: "testuser@example.com",
        password: "SecurePass123"
    },

    //logging
    loglevel: "INFO",

    //retry configuration
    retryCount: parseInt(process.env.RETRY_COUNT || '3', 10)
}

console.log(config.retryCount)

/*
https://www.npmjs.com/package/dotenv

Step 1: Install the dotenv npm :
npm i dotenv
Step 2: Created a .env file - key and value pair(string format)
Step 3: require('dotenv').config() line has to added at the top
Step 4:Access the .env key: process.env.<key>

*/

/* retryCount:parseInt(process.env.RETRY_COUNT||'3',10) - 
Step-by-step explanation
1. process.env.RETRY_COUNT

Reads the environment variable named RETRY_COUNT.
Environment variables are always strings (or undefined if not set).
Example:RETRY_COUNT=5 Then process.env.RETRY_COUNT // "5"
2.If process.env.RETRY_COUNT value is not set, default value "3" will be taken.
3.parseInt("3",10) - converts to numeric value to the base 10

*/