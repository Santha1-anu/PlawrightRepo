function greet():void //since the function greet doesnt return any value we give void ,otherwise typescript automatically identifyu the return type which is known as type inference
{
    console.log("function...1")
}
greet()

//parameterised function,on calling we need to get the function

function addition(a:number,b:number)
{
    console.log(a+b)
}
addition(10,12)

//parameterised function,on calling we need to get the function with return type

function subtraction(a:number,b:number):number//here number is written to understand the return type is number
{
    return a-b;
}
console.log(subtraction(10,5))
//never
function stop():never{//never function is used when we need not want to stop the prgrm immediately
    throw new Error("Something went wrong")//error is the class
}
stop()
