// document.getElementById('b5').innerHTML="Our first javascript code";
// document.write("Hello word");
// window.alert("Welcome my website!!!!");
//single line comment
/* multi line comment */
//difference among let var and const
// var (num1)=25;
// console.log(num1)=30;

// let num2=30;
// console.log(num2);
// const pi=3.1416;

//     let number=25;
// console.log(number);
// }
// let firstName;
// let lastName="Mim";
// let number=12;
// let isBanglideshi=false;
// let mumber2="24"
// let number3="3.1416"
// let isIndian=false;
// let person={
//     firstName:"Aishay",
// }
// let value = null;
// let firstName="Sabira";
// let lastName="  Islam";
// let fullName=firstName + lastName;
// console.log(fullName);

// let x =3;
// let y =2;
// console.log(x=x+y)
// console.log(x!=y)


// let age = 18;
// let text1 = "You can Not drive!";
// let text2= "You can Not drive!";

// if (age >= 18) {
//   console.log(text1);
// }
// {

// }else{
//         console.log(text2);

// }
// let mark=80;
// let (mark>=80){
//     console.log("your grade is a+");
// }else if(mark >=70){
// console.log("your grade is A");
// }else if("mark>=")
//switch 
let score = 90;
switch (true) {
    case (score >= 80 && score <= 100):
        grade = "A+";
        console.log(grade);
        break;
    case (score >= 70 && score <= 79):
        grade = "A";
        console.log(grade);
        break;
    case (score >= 60 && score <= 69):
        grade = "A-";
        console.log(grade);
        break;
    case (score >= 50 && score <= 59):
        grade = "B";
        console.log(grade);
        break;
    
        case (score >= 40 && score <= 49):
        grade = "C"
        console.log(grade);
        break;

        case (score >= 33 && score <= 32):
        grade = "D"
        console.log(grade);
        break;

    case (score >= 0 && score <= 32):
        grade = "F";
        console.log(grade);
        break;

    default:
        grade = "Invalid score";
        console.log(grade);

}

