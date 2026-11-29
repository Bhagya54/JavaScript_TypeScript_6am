function isPalidrome(str) {
    let rev = ""
    for (let i = str.length - 1; i >= 0; i--) {
        rev = rev + str.charAt(i);
    }
    return str === rev
}

console.log("Is my string a palindrome or not??", isPalidrome("madam"))
console.log("Is my string a palindrome or not??", isPalidrome("hello"))