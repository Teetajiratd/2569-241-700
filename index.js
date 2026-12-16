//

let name ="Jone Doe";
let age = 30;
let surnname = "jane Smith";
const PI = 3.14;
console.log("Name:", name);
console.log("Age:", age);
console.log("PI:", PI);
/*
+ คือบวก
- คือ ลบ
* คือ คูณ
/ คือ หาร
% คือ หารเอาเศษ
*/
let a = 5
let b = 10
let aa = "tom"
let bb = 'aa'
let c = a + b
console.log("name + surnname :", name + " " + surnname);
console.log(c)

/*
== คือ เท่ากับ
!= คือ ไม่เท่ากับ
> คือ มากกว่า
< คือ น้อยกว่า
>= คือ มากกว่าหรือเท่ากับ
<= คือ น้อยกว่าหรือเท่ากับ
*/
let num1 = 10
let num2 = 20

let total = num1 + num2
console.log(total)

//if condition

if (num1 < num2){
        console.log("num1 น้อยกว่า num2")
}else{
    console.log("num1 มากกว่า num2")
}
//if else if condition
if(num1<num2){
    console.log("num1 น้อยกว่า num2")
}else if(num1>num2){
    console.log("num1 มากกว่า num2")
}else{
    console.log("num1 เท่ากับ num2")
}

let score = 85
if(score >= 90){
    console.log("Grade A")
}else if(score >= 80){
    console.log("Grade B")
}  else if(score >= 70){
    console.log("Grade C")
}else if(score >= 60){
    console.log("Grade D")
}else{
    console.log("Grade F")
}