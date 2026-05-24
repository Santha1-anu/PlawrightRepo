let x=[1,2,3,4]
console.log(x)

let y=Array(1,2,3)
console.log(y)

let z=Array(3)//3 spaces created,array is dynamic means we can add elements more than the space allocated
console.log(z)
//z.push(1)
console.log(z)
for(let i=1;i<=3;i++)
{
    z.push(i)
}
console.log(z)

console.log(z.length)

let fruits=["banana","apple","mango"]
fruits.sort()
console.log(fruits)

let num=[1,9,0,5,2]
num.sort((a,b)=>a-b)//arrange in ascending
console.log(num)

num.sort((a,b)=>b-a)//arrange in descending
console.log(num)

let num1=[1.2,2.5,3.6,0.4]
num1.sort((a,b)=>a-b)
console.log(num1)