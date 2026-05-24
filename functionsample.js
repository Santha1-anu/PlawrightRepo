//function function_name()
//{
    //code to execute
//}
function display()
{
    console.log("hai")
}
display()//method calling

function add(a,b)//parameterised
{
console.log(a+b)
}
add(5,4)

function addition(a,b)
{
    return a+b
}
let sum=addition(2,3)
console.log(sum)

//Anonymouse function
let sum2=(a,b)=>a+b
console.log(sum2(4,3))