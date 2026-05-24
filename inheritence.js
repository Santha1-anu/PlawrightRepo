class Parent{
show()
{
    console.log("Anu is smarter")
}
}
class Child extends Parent{

}
let obj=new Child()
obj.show()
console.log("*********************************")

class Animal{
    eat(){
        console.log("Lion is a wild animal")
    }
}
class Cow extends Animal{
drink()
{
    console.log("Sheep is a domestic animal")
}
}
let obj1=new Cow()
obj1.eat()
obj1.drink()
console.log("***********************************")

class Person{
    constructor(name){
        this.name=name
    }
    show(){
        console.log("Hello"+" "+this.name)
    }
}
class Baby extends Person{
    display(){
        console.log("Hii world")
    }
}
let obj2=new Baby("Anu")
obj2.show()
obj2.display()
console.log("***********************************")
// super keyword is used to access parent class constructor //
class Parent1{
    show(){
        console.log("completed palywrght successfully")
    }
}
class Child2 extends Parent1{
    show(){
        console.log("Placed with playwright AI qualification with high salary")
        super.show() //super kw is used to invoke parent class constructor and method//
    }

}
let obj3=new Child2()
obj3.show()
console.log("*************************************")
//super inside constructor
class Person2{
    constructor(name){
        this.name=name
    }
}
class Student extends Person2{
constructor(name,mark){
    super(name)//calling a constructor
    this.mark=mark
}
show()
{
    console.log(this.name +" "+this.mark)
}
}
let obj4=new Student("Anu",56)
obj4.show()