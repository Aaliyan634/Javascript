// FUNCTIONS

// function Defination // ( ya kam krna ka leya use hota ha ka kam ho ga kiya  );
// function functionName (){
    // Do some work
// }

// FUNCTION CALL// ( kam karwana ka leya hum function call ko use krta hain)
// functionName()

// ----------------------------------------------------------------------------------------------

//Start function
// function myFunction () { // hum apna input ka andr ko parameter kahtay hain input ka andr ka mtlb ( is ka andr ka text ko input ka andr ka text kahtay hain)
    // console.log("hello Aaliyan");
    // console.log("what are you doing");
// }
// function ko call krna ka leya usi function ka name call krna prha ga phr function console ma ay ga 
// myFunction();//jitne dafa bhi jao print krwa skta ho
// myFunction();



// function myFunction (msg) {// is ko hum parameteer kahtay hain 
//     console.log(msg)

// }
// myFunction("I love js java scipt ") // is ko hum argument kahtay hain parameter argument same he chez hote ha call krna wala ko arrgument kahtay hain or define wala ko (function call ka andr jis value ko hum pass kr datay hain usa argument khta hain)

// -------------------------------------------------------------------------------------------------




// function sum (x, y) {
//     console.log(x + y)
// }
// function sub (a, b){
//     console.log(a - b)
// }

// -----------------------------------------------------------------------------------------------------
                                      //RETURN
// return ka mtlb hota ha k function se koi value bahar lana ho 
// function parameter yani (is ka andr ke value jo ha ) wo function ka andr he chalay ge bhar work nahin karay ge 

// function sum (x, y) {
//     s = x + y
//     return s;

// }
// let val = sum (5, 5);
// console.log(val);

// function sub (x, y){
//     a = x - y
//     return a;

// }
// let val1 = sub (10 , 5);
// console.log(val1)

// function multi (x , y) {
//     b = x * y
//     return b;
// }
// let val2 = multi(2, 5);
// console.log(val2)

// function divide (x , y) {
//     c = 2 / 5
//     return c;
// }
// let val3 =  divide(2 , 5);
// console.log(val3);

// -------------------------------------------------------------------------------------------------
                                    // ARROW Function =>
        // (YA HAMARA INPUT HAIN IN INPUT KA ANDR KIYA KAM KRNA HA YA => ARRAY FUNCTION BTAY GA)
        // ISA KISI VARIABLE KA ANDR STORE KRNA PRHA GA JAB HE YA WORK KARAY GA 
        // modern java Script
//ADD
// function sum ( x, y){
// }
// let add = (x, y) => {
//     console.log(x + y)
// }
// add(2, 10);

// //SUB
// function subtraction (a, b){
// }
// let sub = (a , b) => {
//     console.log(a - b)
// }
// sub(10, 5);
// //MULTI
// function multiplication (a , b){

// }
// let multi = (a , b) =>{
//     console.log(a * b);
// }
// multi(2, 5)

// //DIVIDE
// function division (a , b) {
// }
// let div = (a , b) =>{
//     console.log(a / b);
// }
// div(7, 8)

// create a function using a function keyword that takes a string that an arrguments and return the number  of vowels in the string
// function countvowels (str){ //Ye ek function banata hai jiska naam countvowels hai aur ye ek parameter str leta hai (jo string hoga).
//     let count = 0;
//     for (const char of str){ //Iska matlab: string ke har character ko ek ek karke nikalna.Har character ko variable char me store karega.
//         if ( char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//             count++;

//         }
        
//     }
//  return count;
// }

//Examole of return
 //function add(a, b) {
//   return a + b;  // yahan se result function ke bahar chala jayega
// }

// let result = add(5, 3);
// console.log(result); // Output: 8

//  const countvowels = (str) => {
//     let count = 0;
//     for (const char of str ){
//         if( char === "a" || char === "e" || char === "i" || char === "o" || char === "u")
//             {
//                 count++;

//         }
//     }
//     return count
//  }
//  let volcount = (str) =>{
//     let count = 0;
//     for ( let char of str){
//         if( char === "a" || char === "b" || char === 1 || char === 2
            
//         ){
//             count++

//         }
//     }
//     return count
//  }



// let vowelscount = (str) => {
//     let count = 0;
//     for ( let char of str){
//         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u"){
//             count++;
    
//         }
//     }
//     return count
// }


// --------------------------------------------for Each loop in Arrays ----------------------------------------
// forEach array ke har item ko aik aik kar ke uthata hai.
// Har dafa aap jo function dete hain, wo us item par chalta hai.
// Upar wale example me, pehle "apple", phir "banana", phir "mango" print hoga.
// Yani, forEach se aap asaani se array ke tamam elements par koi bhi kaam repeat kar sakte hain.
//  let fruits = ["apple", "banana", "mango"];
//  fruits.forEach(function(item, index){
//      console.log(index, item);
//  });

// let array = [1,2,3,4,5,6,8,9,10];
// array.forEach( function funcvalue (value) {
//     console.log(value)

// })
// let Arrays = ["A", "B", "C" , "D" ,"E"];
// Arrays.forEach( function alfaarray (value, index) {
//     console.log(alfaarray)

// } )

// --------------------------is ko hum => arraow function ma krta hain -----------------------------------------
// const array = ["a,1", "b,2", "c,3", "d,4"];
// array.forEach(( val) => {
//     console.log(val.toUpperCase())

// });

// let arr = ["karachi", "hyderabad", "lahore" ,"larkana"];
// arr.forEach((val) => {
//     console.log(val.toUpperCase() )
// }
// )

// let arr1 = [1,2,3,4,5,6,7,8,9,10];
// function printsquare (num) {
//     console.log(num + (num * num))
// }
// arr1.forEach((value) => {
//     printsquare(value);
// })

// square lana ka dura tarika 
// let arr = [2,4,6,8,10];
// arr.forEach((val)=>{
//     console.log(val*val)
// })

// -------------------------------------CALC SQUARE
// let nums = [110, 220, 440, 500];
// let clacsquare = (num) => {
//     console.log(num * num)
// }
// nums.forEach(clacsquare);

// -------------------------------------------------MAP--------------------------------------------------


// map JavaScript ka ek array method hai jo har element par ek function apply karta hai aur naya array return karta hai.
// Yani, agar aapke paas ek array hai aur aap uske har element ko kisi tarah se badalna chahte hain (jaise square lena, kisi string ko uppercase karna, etc.), to map use hota hai.

// Kaam ka tareeqa:

// map har element par aapka diya hua function chalata hai.
// Jo bhi value function return karta hai, wo naye array me aa jati hai.
// Original array change nahi hota.
// Example:
// let arr = [1, 2, 3, 4]; // Original array
// let squares = arr.map(function(val) { // Har element par function apply karna
//     return val * val; // Square nikalna
// });

// Istemaal:

// Jab aapko array ke har element ko modify kar ke naya array banana ho.
// Summary:
// map array ke har element par function apply kar ke naya array banata hai.

// let arr = [65, 69, 78, 47, 80];
// let arr1 = arr.map((val) => {
// return(val * val)
// })
// console.log(arr1)

// ------------------------------------------(FILTER)---------------------------------------------------------

// filter JavaScript array method hai jo array ke har element par ek function apply karta hai, aur sirf un elements ko naya array me rakhta hai jin par function true return kare.

// Use case:
// Jab aapko kisi array se kuch specific elements chahiye (jaise sirf even numbers, ya sirf positive values).

// Example:
// let numbers = [1, 2, 3, 4, 5, 6];
// let evenNumbers = numbers.filter(function(num) {
//     return num % 2 === 0; // Sirf even numbers ko select karega
// });
// console.log(evenNumbers); // Output: [2, 4, 6]
// Summary:

// filter har element ko check karta hai.
// Agar function true return kare, to wo element naya array me aata hai.
// Original array change nahi hota.
// Agar koi aur example chahiye ya code me use karna hai to bataen!

let arr = [1,2,3,4,5,6,7,8,9,10];
let evenArray = arr.filter((val) => {
    return val % 2===0;
})
console.log (evenArray)