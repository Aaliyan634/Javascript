// Arrays
//array is special type of object

// let numbers = [97, 82, 76, 42, 49];
// console.log(numbers);
// console.log(numbers.length); //.length ak property hote ha  property ka  mtlb ha ka bas kuxh value da dana 

// let heros = ["spiderman", "superman", "badman", "hunk", "hulkdiamond"];
//loops for array
// for loops
// for (let indx = 0; indx < heros.length; indx++){
//     console.log(heros[indx]);
// }


// // for of loops 
// let heros = ["spiderman", "superman", "badman", "hunk", "hulkdiamond"];
// for (let hero of heros){
//     console.log(hero);
// }

// PRACTICE QUESTION
// let num = [85, 97, 44, 37, 76, 60];
// let sum = 0;

// for (let val of num){
//     sum += val;// is ma hum na add kar deya sum ka andr value ko
// }
// let avg = sum / num.length; // is ma hum na divide keya ha sum ko num ke length sa 
// console.log(avg)

// // += assigment operator Is ka kaam yeh hota hai ke left side ki value me right side ki value add karke dobara left side variable me save kar deta hai.


// let num = [40, 45, 67, 86, 93];
// let sum = 0;
// for (let val of num){
//     sum += val
// }
// let avg = sum / num.length;
// console.log(`avg marks of the class = ${avg}`)
// Backticks (`, template literal) → string ke andar variable ya expression ko ${...} ke through likhne ke liye.
// ${avg} → variable avg ki value yahan inject (print) hogi.



// QUESTION NO 2

// let items = [250, 645, 300, 900, 50];
// let indx = 0;
// for (let val of items){
//     console.log(`value of index ${indx} = ${val}`);
// }

// let items = [250, 645, 300, 900, 50];
// let indx = 0;
// for (let value of items){
//     indx++
//     console.log(`value of index ${indx} = ${value}`)
// }

// let items = [250, 645, 300, 900, 50];
// let indx = 0;
// for (let val of items){
//     indx++
//     console.log(`value of indx is ${indx} = ${val}`)

// }
// for (let i = 0; i < items.length; i++){
//     console.log(`value of indx is ${i} = ${items[i]}`)
// }


// let items = [250, 645, 300, 900, 50];
// let  i = 0;
// for (let val of items){
//     console.log(`value of indx ${i} = ${val}`)
// let offer = val / 10; //= ka matlab hota hai assign karna (right side ka result left side variable ko dena).
// items[i] = items[i] - offer;
// console.log(`value of offer items = ${items[i]}`)
// i++
// }
// items[i] → array ka ek element (jo index i pe hai).

// items[i] - offer → us element se offer subtract kiya.

// = → result ko wapas usi index ke element me store kar diya.
// let items = [220, 645, 900, 700, 427];
// let i = 0;
// for (let val of items){
//     console.log(`value of indx ${i} = ${val}`)
//     let offer = val / 10;
//     items[i] = items[i] - offer;
//     console.log(`value of offer items = ${items[i]}`)
//     i++

// }

// ARRAY METHODS
// PUSH (PUSH KRNA KA MTLB HOTA HA ARRAY KA END MA CHEZON KO ADD KRNA )
//POP (POP KRNA KA MTLB HA DELETE KRNA )

// //PUSH //(ARRAY KA END MA CHEZON KO ADD KRNA)
// let fruitsitems = ["apple", "mango", "banana", "grapes", "orange"];
// fruitsitems.push("watermelon", "pineapple", "kivi");
// console.log(fruitsitems)


// POP (END SA ITEMS KO DELETE KRTA HA PHR RETURN BHI KR DATA HA )
// let fruitsitems = ["apple", "mango", "banana", "grapes", "orange"];
// fruitsitems.pop();
// let deleteitem = fruitsitems.pop()
// console.log(fruitsitems);
// console.log("deleteitem" , deleteitem)

// let fruits = ["apple", "banana", "orange", "grapes", "kivi"];
// fruits.pop();
// let deleteitem = fruits.pop()
// console.log(fruits);
// console.log("deleteitem" , deleteitem);

// TOSTRING (ARRAY KO STRING MA CONVERT KRTA HA )
// let fruits = ["apple", "banana", "orange", "grapes", "kivi"];
// let fruitsString = fruits.toString(); //= equal krna ka mtlb is variable ka andr ya jama ho jay 
// console.log(fruitsString);

// let vegetable = ["potato", "tomato", "onion"];
// let vegetableString = vegetable.toString();
// console.log(vegetableString);



//ARRAY METHOD
// CONCAT() // YA MULTIPE YAHI DO ARRAY YA STRING KO YA DO VARIABLE KO AK KAR DATA HA MTLB IS KO LAGANA SA WO DONO AK HE HO JAIN GA 
// let heros = ["spiderman", "hulk", "hulkdiamond"];
// let superheros = ["superman", 'badman', "hunk"];
// let pakistaniHeros = ["Alezashah", "mehakmalik"];
// let powerfullHeros = heros.concat(superheros, pakistaniHeros);// ya is na do arrays ko jor ka ak kar deya ha hum is sa multipels bhi kr skta hain 
// console.log(powerfullHeros)



//UNSHIFT 
// (UNSHIFT) YA BHI PUSH KE TRHA KAM KRTA HA IS KA MTLB YA KOI BHI NAME phla  ADD kr DATA HA KISI ARRAY YA STRING MA 
// let heros = ["superman", "spiderman", 'badman'];
// heros.unshift("hunk");//unshift() array return nahi karta, balki array ki new length return karta.
// console.log(heros)


// //SHIFT
// //(SHIFT KA KAM HOTA HA DELETE KRNA MTLB ARRAY YA STRING KA ANDR PHLA WORD DELETE KR DATA HA )
// let num = [11, 22, 33, 44, 55, 66, 77, 88, 99];
// num.shift();
// console.log(num)



//SLICE
// (SLICE IS KA KAM HOTA HA CAKE KE TRHA AK TUKRA NIKL LANA BECH KA ARRAYS YA STRING SA)
// let hero = ["superman", "spiderman", 'badman', "hulk", "hulkdiamond","thor"];// is ka kabhi bhi end ka number ya name nahin ay ga 
// console.log(hero.slice(1, 3))



// splice()
//(chnage original array add remove and replace) splice (1 start number indx ) (2 number pa delete count krta ha ka kitna dellete krta ha ) (or end ma add kitna krna ha wo btata ha )
// let num  = [1,2,3,4,5,6,7,8,9,10];
// num.splice(2, 1 ,4,5,4,);
// console.log(num)


// PRACTICE QUESTIONS
let companies = ["bloomberg", "microsoft", "uber", "google", "ibm", "netflix"];
companies.shift();
console.log(companies);

let companies1 = ["bloomberg", "microsoft", "uber", "google", "ibm", "netflix"];
companies1.splice(2, 1, "olla");
console.log(companies1);

let companies2 = ["bloomberg", "microsoft", "uber", "google", "ibm", "netflix"];
companies2.unshift("Amazom");
console.log(companies2)
//push end ma add krta ha or unshift phla add krta ha word


let companies3 = ["bloomberg", "microsoft", "uber", "google", "ibm", "netflix"];
companies3.push("Amazon");
console.log(companies3)







