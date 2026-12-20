//Login to app.vwo.com
/*
1. openBrowser
2. go to the website- Login Page
3. enter credentials
4. click on login button
*/

function openBrowser(callme) {
    setTimeout(function () {
        console.log("Step 1: Open the browser")
        callme();
    }, 1000)
}

function goToLoginPage(callme) {
    setTimeout(function () {
        console.log("Step 2:Navigated to app.vwo.com")
        callme();
    }, 2000)
}

function enterCredentials(callme) {
    setTimeout(function () {
        console.log("Step 3:Entered username and password")
        callme();
    }, 1000)
}

function clickLogin(callme) {
    setTimeout(function () {
        console.log("Step 4:Click Login Button")
        callme();
    }, 1000)
}

openBrowser(function () {
    goToLoginPage(function () {
        enterCredentials(function () {
            clickLogin(function () {
                console.log("Test Complete")
            })
        })
    })
})