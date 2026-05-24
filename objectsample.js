//Syntax using object literal
//let object_name ={}
// key1;value 1,
//key 2;value 2
//}

let student={  //{  object literal
    name:"ABC",// property name = value of the property
    age:20
}
console.log(student.name,student.age)
console.log("*********************************")
//object literal with function/function
let i={
    firstname:"John",
    lastname:"samuel",
    fullname:function()//full name is the name of the action
{
    console.log(this.firstname+this.lastname)// + symbol is used to combine two strings
}
}
i.fullname()
console.log("firstname "+i.firstname)
console.log("Lastname "+i.lastname)
console.log("*******************")

//short hand method

let student1={
    name:"Anitha",
    age1:" 20 ",
    study()
    {
       console.log(this.name,this.age1)//this keyword used to access the property
    }
}
student1.study()
console.log("**************")
//object keyword with parameter

let student2={
    name: "Asha",
    study(subject){
        console.log(this.name+" is studying "+subject)
    }
}
        student2.study("Maths")
        student2.study("Physics")
        console.log(student2.name)
        console.log("*****************")
//with return
    
let student3= {
name:" Sha ",
study(subject){
return this.name +" is studying "+subject
}
}
//calling the method and storing the return value
let result1=student3.study("computer")
let result2=student3.study("Science")

//printing return values
console.log(result1)
console.log(result2)
console.log(student3.name)
console.log("**************")
