//syntax
//class class_name{

//}
class student{
    name="jo"
}
let obj=new student()//student function bracket is used to call class
console.log(obj.name)
//when new object is created ,constructor is also created internally
console.log("***********************")

//class with method//

class student1{
    name="kiran"
    display()//method and also inside clas no need of function keyword
    {
console.log(this.name)//this kw is used to get the value of name
    }
}
let obj1=new student1()
obj1.display()

console.log("***********************************")

class student2{
    constructor(name)
    {
        this.name=name
    }

display(){
    console.log(this.name)
}
}
let obj2=new student2("shalin")
obj2.display()//constructor is a special method in a class that is automatically executed when an object is created and is used to initialize value
console.log("******************************")

class student4{
constructor(name,age){
    this.name=name
    this.age=age
}
display(){
    console.log(this.name,this.age)

}
}
let obj4=new student4("anu",20)
let obj41=new student4("krishna",21)
obj4.display()
obj41.display()
console.log("*****************************")

class student5{
    get college(){//get is a keyword for getter method to retrieve data and must use return kw
        return "ABC College"
    }
}
let obj5=new student5()
console.log(obj5.college)//this is how we call getter method