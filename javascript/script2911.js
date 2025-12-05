// ------ Data types ------

// categorized into primitive and non-primitive types

/* ------ primitive ------- */

// -------- 1.) Number

let num = 589;

console.log(typeof num, num);

// Naming convension

// let num = 122;

//let myNameIsWhat = 11223 // camel case 

//let my_name_is_what = 11223 // snake case

// let my-name-is-what = 1233 // kabab case

// ---------- 2.) String 

let firstName = "Aman"; // double quotes
let lastName = 'Kulshrestha' // single
let fullName = `Hello, ${firstName} ${lastName}`

console.log(typeof firstName , typeof lastName , firstName ,lastName);

console.log(typeof fullName,fullName);

// ----------- 3.) Boolean

let bool = true;
let bool1 = false;

console.log(typeof bool , typeof bool1 , bool , bool1);

// ------------ 4.) Undefiend

let un = undefined; // declaration

console.log("undefuned : ",typeof undefined, un);

// let xyz;

// console.log("xyz :",xyz);


// ----------- 5.) null

let nu = null;

console.log(typeof nu , nu);

// ---------- 6.) Symbol

// let sym1 = Symbol("Aman");
// let sym2 = Symbol("Aman");

// -------

// let val1 = "Aman";
// let val2 = "Aman";

// console.log(val1 == val2);
// console.log(sym1 == sym2);

// ----------- 7.) BigInt

// let big = 12346790456780986n;
// console.log(typeof big, big);


// ----------------------------- Non - primtive -------------------------------------

// ---------------- 1.) Array

// let arr = [1, 2 ,null , "Aman" , 5 , true , 7 , ["1"]];
// console.log(typeof arr , arr);

// --------------- 2.) Object

// ; , : , ,

// let obj = {
//     name : "Karan",
//     age : 27,
//     email:"aman@gmail.com"
// };

// console.log(obj.name, obj.age);

// console.log(`My name is ${obj.name} and my age is ${obj.age} and my email is xyz@gmail.com`);

// ----------- Function 

let num1 = 10
let num2 = 10

console.log(num1 + num2);


function app(){

    console.log(num1 + num2);
    
}

app();
app();
app();
app();
app();


















