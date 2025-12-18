// -------------------------------------------------------DOM-------------------------------------------------------
//{ -------------SELECTORS------------------- console.dir()-------------------------------------------------------

// JavaScript mein console.dir() ek method hai jo browser ke console (Developer Tools) mein JavaScript object ka detailed structure (tree view) show karta hai.
// Yeh basically kisi object ke properties aur methods ko readable form mein explore karne ke liye use hota hai.
// EXAMPLE
// console.dir(window);
// console.dir(document.body);
// console.log(document.body.childNodes[1])

// ------------------------------------------------DOM ID -----------------------------------------------------------
// special ka leya use hote ha jasa sab bacho ka alag alag roll number ya print kr data ha screen pa 
// let heading = document.getElementById("header");
// console.log(heading)

// -------------------------------------------------DOM CLASS--------------------------------------------------------
// document.get element by class name bhot sara elemnts ko ak he class da skta hain class ma syle.css sa styling dana ka leya (.DOT) ka sath class ka name likhtay hain 
// let headin = document.getElementsByClassName("heading");
// console.log(headin)


// ----------------------------------------------DOM TAGNAME --------------------------------------------------------
// document.get element by tag name is ka kam hota ha html ka tags ko select kr ka dom ma la ana 
// let tag = document.getElementsByTagName("p");
// console.log(tag);
// console.dir(tag);

// --------------------------------------------------QUERY SELECTORS----------------------------------------------
// document.query selectors ya ak speacial selector ha is ka andr (hum dom id dom class dom tagname) sab likh skta hain lakin ya phla he selector select krta ha agr sara selector select karwana ha to (document.query selector all () all karna ho ga wrna ya ak he selector  add karay ga  1 elemt chahiya to ya use hota ha )
// let query = document.querySelector("p");
// console.log(query)

// ------------------QUERY ALL--------------or agr sara elemts chaiya to ya all use hota ha ya ak node  list da daga jis sa and all items mojud hun ga 
// let query = document.querySelectorAll("p");// ya hum na tagname ma likha ha 
// console.log(query)

// let query = document.querySelectorAll(".heading");// class ka sath ma hum na . lagana ha 
// console.log(query);

// let query = document.querySelectorAll("#button");
// console.log(query)

// --------------------------------------------DOM MANIPULATION--------------------------------------------------
//PROPERTIES (KUXH PROPERTIES HAIN JIN KE VALUES KO HUM GET BHI KR SKTA HAN OR CHECK BHI KR SKTA HAIN ){GET KRNA KA MTLB HA KA VALUES KO  CHECK KRNA OR VALUE KO SET BHI KR SKTA HAIN IS KA MTLB HA HUM VALUE KO CHNAGE BHI KR SKTA HAIN UPDATE BHI KR SKTA HAIN}

// ------------------------------------------------TAG NAME--------------------------------------------------------
// is sa humkisi ka bhi tagname pata kr skta hain for example agr  hamara ak variable ha tagname ka name sa or hum us variable ka aga. tagname laga dain to hamain us ka tag yani h1 mil jay ga 
// let tagname = document.getElementById("header");
// console.log(tagname)


// --------------------------------------------------innerTEXT-------------------------------------------------------
// "innerText" ek JavaScript property hai jo kisi HTML element ke andar likhi hui visible text ko get (padhne) ya set (likhne) ke liye use hoti hai ya text content return krta ha .
// let div = document.querySelector("div");
// console.log(div.innerText)

// -----------------------------------------------------innerHTML--------------------------------------------------------
// ya return krta ha plain text or html content ko or un ko elements ko ya pura html ka code la ata ha lakin is ma tags bhi a jatay hain html ka or hum is sa changebhi kr sktay hain html ka code ke or hum is ma text bhi likh sktay hain hum is ko bold italic banana ka leya bhi use kr sktay hain 
// let innerHTML = document.querySelector("div");
// console.log(innerHTML.innerHTML)

//-------------------------------------------------CHILDNOTE-------------------------------------------------------
//child note wo hote ha jo parent ka necha atay ha for example body ka andr div ha to div body ka childnote ho ga or 3 chiz hote ha sibling sibling ka mtlb hota ha bhai bahan for exapmle boy ha body ka andr ak div ha or us ka necha ak script ka tag ha to ya silings khalain ga yane bhai bahan
// (2 trha ka child hotay hain ak 1 child 2 hota ha last child)
// let query = document.querySelectorAll("div");
// console.dir(d)

//------------------------------------------------------TEXT CONTENT----------------------------------------------------
// is sa hum text ko change kr skata hain hum chahy is sa content ya html code change kr skta hain (text content ka kam hota ha hidden text ka content bhi dikha data ha ya )
// let textcontent = document.querySelector("div");
// console.log(textcontent)

// let h3 = document.querySelector("h3");
// console.log(h3)


// -------------------------------------------------------practice QUESTIONs--------------------------------------------
// let heading = document.querySelector("h1");
// console.dir(heading.innerText)
// heading.innerText = heading.innerText + "wellcome to aaliyan khan zada"

