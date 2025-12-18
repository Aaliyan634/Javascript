// create a even number and odd number
// even number
// for (num = 0; num <= 100; num++){
//     if (num%2 === 0)
//         console.log("num = ", num);
// }
// // Odd numbers
// for (num = 0; num <= 100; num++){
//     if(num%2 !== 0)
//         console.log("num = ", num);
// }

// let gameNum = 25;
// let userNum = +prompt("enter the correct number");
// while(userNum != gameNum){ //!=is ka mtlb ha not equal to
//     userNum = prompt("wrong number please enter the correct number")
// }
// console.log("congratulation you are enter the correct number")

// CREATE A GAME 
// let gameNum = 25;
// let userNum = +prompt("enter your number");
// while(userNum != gameNum) {
//     userNum = prompt("wrong number please enter the correct number")
// }
// console.log("congratulation you are win this game ");

// STINGS

// let obj = {
//     item: "pen",
//     rupees: 10,
// }
// console.log("the cost of", obj.item, "is", obj.rupees,"rupees");

//string interpolation kahtay hain
// Template literals
// let obj1 = {
//     item: "pen",
//     cost: 10,
// }//ak single string ka andr combine kar do
// // let output = (`the cost of ${obj1.item} is ${obj1.cost} rupees`);
// // console.log(output);
// let myself = {
//     name: "Aaliyan",
//     age: 19,
//     myField: "web developer",
// }
// let my = (`I am ${myself.name} I am ${myself.age} years old and I am a ${myself.myField}`);
// console.log(my);

// is ko hum mathematics ka leya bhi use kr skta hain

// SCAPE CHARACTER (/n) is ka kam ha consolema br ka kam krta ha ya mtln netxt line
// console.log("apna\ncollege")

// // AB AGR HAMAY TAB KA SPACE CHAHIYA HOTA A JASA APNA COLLEGE MA THORA ZIYADA SPACE TO HUM (\T) KA USE KARAIN GA
// console.log(`apna\tcollege`);

// // STRING KE LENGHT KO PRINT (.LENGTH SA HO GA ) is ka mtlb ha ka kitna wors hain sting ka wo count karta ha 
// let str = (`apna college ha`);
// console.log(str.length);

//STRINGS METHODS

// (ToUpperCase) all letters ko capital ma kr day ga yani har letters ko bara kr data ha 
// let str = "apna college";
// let newstr = str. toUpperCase();
// console.log(str, newstr);
// agr hum new string ko str ma he karwa dain 
// let str = "apna college";
// str = str. toUpperCase();
// console.log(str);

// (ToLowerCase) ya all letters ko lowerCase ma yani small alfabets ma covert kr data ha 
// let str = "APNA COLLEGE";
// str = str. toLowerCase();
// console.log(str);

// TRIM
// IS KAM KAN HA JO KHALI SPACE HA UN KO YA REMOVE KR DATA HA TRI KR DATA HA strating and ending ke spacing ko removed krta ha khali
// let str = "       apna college js           "
// console.log(str.trim());

// SLICE
// ya words ko removed krna ka kam krta ha lakin ya end ka ak word nahin likhta ak kam count krta ha agr hum 1 sa 5 tak karain ga to 4 tak ay ga 5 tak kabhi bhi naahin ay ga 
// let str = "0123456";
// console.log(str.slice(1, 5));

// CONCAT
// IS KA KAM HOTA HA DO STRING KO JORNA EXAMPLE AK SRING HA 1 OR 2 HA 2 TO YA DONO KO JOR SKTA HA ya 2 variables ko ak he line ma print kkarwa data ha 
// let str1 = "apna";
// let str2 = "colllege";
// let result = str1. concat(str2);
// console.log(result);
//hum isa + ka zariya bhi kr skta ha or is ma + laga ka koi bhi sting ka andr text da sktay hain
// let str = "apna";
// let str2 = "college";
// let result = "I am learning coding in" + str + str2;
// console.log(result);

// REPLACE
// IS KA KAM SA HUM WORDS MA CHANGNG KR SKTA HAIN JASA HUM NA STING MA APNA COLLEGE DEYA OR AGR HUM CONSOLE MA JA ka str. replace kar ka us ka ( ) ma dura words likh dain to wo change ho jay ga 
// let str = "hello";
// console.log(str.replace("lo","p"));

//charAt
// // ya sirf words ka index number btata ha
// let str = "I love shardha khapra";
// console.log(str.charAt(10));

// PRACTICE QUESTION
// let fullName = prompt("enter your full name");
// let userName = "@" + fullName + fullName.length;
// console.log(userName);


