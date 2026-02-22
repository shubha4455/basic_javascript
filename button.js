// function greet(){
//     console.log("Hello, World!");

// }
// greet();

// function greetPerson(name)
// {
//     console.log("Hello, " + name + "!");
// }

// greetPerson("Alice");
// greetPerson("Bob");

//function multiply(a,b,c){
  //  return a * b * c;
//}
//let result = multiply(2,3,4);
//console.log(result);
const btn = document.getElementById("myButton");
btn.style.fontSize = "20px";
btn.addEventListener("click", function()
{document.body.style.backgroundColor="black";});

let btn2 = document.getElementById("Button");
align = "center";
let count = 0;
btn2.addEventListener("click", function(){
    count++;
    let countElement = document.getElementById("count");
    countElement.innerText = count;
    countElement.style.color = "red";
    countElement.style.fontSize = "40px";
    align = "center";
    countElement.style.textAlign = align;   
}
);
