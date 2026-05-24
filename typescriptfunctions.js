"use strict";
function greet() {
    console.log("function...1");
}
greet();
//parameterised function,on calling we need to get the function
function addition(a, b) {
    console.log(a + b);
}
addition(10, 12);
//parameterised function,on calling we need to get the function with return type
function subtraction(a, b) {
    return a - b;
}
console.log(subtraction(10, 5));
//never
function stop() {
    throw new Error("Something went wrong"); //error is the class
}
stop();
