class TscClass{
    grow()// on creating function inside class no need to give function keyword
    {
        console.log("New function.......")
    }
}
const  newFn=new TscClass()
newFn.grow()

//on calling a method pass a value and  get  a value
class TscClass2{
    grow2(a:string){
        console.log("The name is "+a)
    }
}
const newfn2=new TscClass2()//creating an object
newfn2.grow2("Anu")//calling the method with the object while passing the value that is given inside the method as parameter

//on creating object we need to get a value,so we need constructor
class TscClass3
{
    constructor (name:string)
    {
        console.log(name)
    }
    grow3()
    {
        console.log("Printing some value")//printing some value will get printed first and then name get printed
    }
}
const newfn3=new TscClass3("anu")
newfn3.grow3()

//print a value inside constructor and also with new method
class TscClass4{
    name:string
    constructor(name:string)
    {
        this.name=name
        console.log(name)
    }
    grow4(age:number)
    {
console.log(this.name)
console.log(age)
    }
}
const nwfn4=new TscClass4("Anu")
nwfn4.grow4(20)

