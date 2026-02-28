
let num  = prompt("enter a number ")
let grade;

if(num >=90 && num<=100){
   grade = "a";
   console.log("your garde is ", grade);
}else if(num>=70 && num <=89){
    grade = "b";
    console.log("your garde is ", grade);
}else if(num>=60&&num<=69){
    grade ="c";
    console.log("your garde is ", grade);
}else if(num<=60 && num>=0){
  grade="f";
  console.log("your garde is ", grade); 
}
else{
    console.log("enter the number between 0 -100");
}
// console.log("your garde is ", grade);