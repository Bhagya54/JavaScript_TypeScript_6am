function orderReady() {
    console.log("Normal Fn - Your order is ready")
}

function placeOrder(item, callMe) {
    console.log("Placed an order for the item:", item)
    callMe()
}

//3 ways to call the callBack fn
//first way - Normal Fn passed as an argument
placeOrder("Pizza", orderReady)

//second way - anonymous callback fn
placeOrder("Burger", function () {
    console.log("Anonymous Fn - Your order is ready")
})

//third way - arrow callback fn
placeOrder("Momos", () => {
    console.log("Arrow Fn - Your order is ready")
})