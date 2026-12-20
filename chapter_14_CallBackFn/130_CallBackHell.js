// Callback Hell - Example 2: Online Shopping Order Flow (16 callbacks)
/*
1.  loginUser
2.  searchProduct
3.  selectProduct
4.  addToCart
5.  applyCoupon
6.  viewCart
7.  enterShippingAddress
8.  selectDeliveryOption
9.  selectPaymentMethod
10. enterCardDetails
11. verifyOTP
12. placeOrder
13. sendConfirmationEmail
14. generateInvoice
15. shipOrder
16. deliverOrder
*/

function step(msg, delay, callme) {
    setTimeout(function () {
        console.log(msg)
        callme()
    }, delay)
}

function loginUser(callme) { step("Step 1: User logged in", 500, callme) }
function searchProduct(callme) { step("Step 2: Searched for 'laptop'", 500, callme) }
function selectProduct(callme) { step("Step 3: Selected product", 500, callme) }
function addToCart(callme) { step("Step 4: Added to cart", 500, callme) }
function applyCoupon(callme) { step("Step 5: Coupon applied", 500, callme) }
function viewCart(callme) { step("Step 6: Viewed cart", 500, callme) }
function enterShippingAddress(callme) { step("Step 7: Shipping address entered", 500, callme) }
function selectDeliveryOption(callme) { step("Step 8: Delivery option selected", 500, callme) }
function selectPaymentMethod(callme) { step("Step 9: Payment method selected", 500, callme) }
function enterCardDetails(callme) { step("Step 10: Card details entered", 500, callme) }
function verifyOTP(callme) { step("Step 11: OTP verified", 500, callme) }
function placeOrder(callme) { step("Step 12: Order placed", 500, callme) }
function sendConfirmationEmail(callme) { step("Step 13: Confirmation email sent", 500, callme) }
function generateInvoice(callme) { step("Step 14: Invoice generated", 500, callme) }
function shipOrder(callme) { step("Step 15: Order shipped", 500, callme) }
function deliverOrder(callme) { step("Step 16: Order delivered", 500, callme) }

// Pyramid of Doom - each step starts only after the previous one finishes
loginUser(function () {
    searchProduct(function () {
        selectProduct(function () {
            addToCart(function () {
                applyCoupon(function () {
                    viewCart(function () {
                        enterShippingAddress(function () {
                            selectDeliveryOption(function () {
                                selectPaymentMethod(function () {
                                    enterCardDetails(function () {
                                        verifyOTP(function () {
                                            placeOrder(function () {
                                                sendConfirmationEmail(function () {
                                                    generateInvoice(function () {
                                                        shipOrder(function () {
                                                            deliverOrder(function () {
                                                                console.log("Order Flow Complete")
                                                            })
                                                        })
                                                    })
                                                })
                                            })
                                        })
                                    })
                                })
                            })
                        })
                    })
                })
            })
        })
    })
})
