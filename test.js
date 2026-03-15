// console.log("Hello, World!");
// alert("Welcome to JavaScript programming!");
// fullName = "John Doe";
// age=30;
// price=19.99;
// x=null;
// y=undefined;
// console.log("Full Name: " + fullName);
// console.log("Age: " + age);
// console.log("Price: $" + price);
// console.log("Value of x: " + x);
// console.log("Value of y: " + y);
// const student = {
//     name: "Alice",
//     age: 22,
//     cgpa: 3.8,
//     isGraduated: false
// };
// const product = {
//     name: "pen",
//     price: 2.50,
//     inStock: true
// };
// let name=prompt("Enter your name:");
// alert("Hello, " + name + "! Welcome to JavaScript programming!");
// console.log("User's name: " + name);
// function countvowels(str) {
//     const vowels = 'aeiouAEIOU';
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         if (vowels.includes(str[i])) {
//             count++;
//         }
//     }
//     return count;
// }
// countvowels(str);




// let arr=[1, 2, 3, 4, 5];
// arr.forEach(function print(element) {
//     console.log(element);
// });
// let evenNumbers = arr.filter((element)=> element % 2 === 0);
// console.log("Even numbers: " + evenNumbers);
// const sum = arr.reduce((accumulator, currentValue) => {
//     return accumulator + currentValue;
// });
// console.log("Sum of all elements: " + sum);
// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText = h2.innerText + " Welcome to JavaScript Programming!";
// let div = document.querySelector("div");
// console.log(div);
// let id=div.getAttribute("id");
// console.log(id);
// let name1=div.getAttribute("name");
// console.log(name1);
// let hh=document.querySelector(".hh");
// console.log(hh);
// let className=hh.getAttribute("class");
// console.log(className);
// hh.setAttribute("class", "hh1");
// console.log(hh);
// div.style.color="red";
// div.style.fontSize="20px";
// div.style.backgroundColor="yellow";
// let newHeading=document.createElement("h3");
// newHeading.innerText="This is a new heading";
// document.querySelector("body").prepend(newHeading);




// let newButton=document.createElement("button");
// newButton.innerText="Click Me";
// newButton.style.backgroundColor="red";
// newButton.style.color="white";
// document.querySelector("body").prepend(newButton);
// let peragraph=document.querySelector("p");



// let modeBtn=document.querySelector("#mode");
// let currentMode="light";    
// modeBtn.addEventListener("click", () => {
//     if (currentMode === "light") {
//         currentMode = "dark";
//         document.querySelector("body").style.backgroundColor = "black";
//     }else {
//         currentMode = "light";
//         document.querySelector("body").style.backgroundColor = "white";
//     }  
//     console.log("Current mode: " + currentMode); 
// });











let boxes = document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset");
let newGameBtn=document.querySelector("#play-again");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turn0=true;
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
const resetGame = () => {
    turn0=true;
    enableBtn();
    msgContainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
       console.log("Box clicked");
       if(turn0){
        box.innerText="0";
        turn0=false;
       }else{
        box.innerText="X";
        turn0=true; 
       }
       box.disabled=true;
       checkWin();
    });
});
const disableBtn=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableBtn=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBtn();
};


const checkWin = () => {
    for (let pattern of winningCombinations) {

        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {

            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("Winner", pos1val);
                showWinner(pos1val);
            }
        }
    }
};
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);












// const boxes = document.querySelectorAll(".box");
// const resetBtn = document.querySelector("#reset");
// const playAgainBtn = document.querySelector("#play-again");

// const msgContainer = document.querySelector(".msg-container");
// const msg = document.querySelector("#msg");

// let board = ["", "", "", "", "", "", "", "", ""];
// let currentPlayer = "O";
// let gameActive = true;

// const winningPatterns = [
//   [0,1,2],
//   [3,4,5],
//   [6,7,8],
//   [0,3,6],
//   [1,4,7],
//   [2,5,8],
//   [0,4,8],
//   [2,4,6]
// ];

// function handleClick(e){
//     const box = e.target;
//     const index = [...boxes].indexOf(box);

//     if(board[index] !== "" || !gameActive) return;

//     board[index] = currentPlayer;
//     box.innerText = currentPlayer;

//     checkWinner();

//     currentPlayer = currentPlayer === "O" ? "X" : "O";
// }

// boxes.forEach(box => {
//     box.addEventListener("click", handleClick);
// });

// function checkWinner(){

//     for(let pattern of winningPatterns){

//         const [a,b,c] = pattern;

//         if(
//             board[a] &&
//             board[a] === board[b] &&
//             board[b] === board[c]
//         ){
//             gameActive = false;

//             boxes[a].style.backgroundColor = "#90ee90";
//             boxes[b].style.backgroundColor = "#90ee90";
//             boxes[c].style.backgroundColor = "#90ee90";

//             showWinner(board[a]);
//             return;
//         }
//     }

//     if(!board.includes("")){
//         gameActive = false;
//         msg.innerText = "Game Draw 🤝";
//         msgContainer.classList.remove("hide");
//     }
// }

// function showWinner(player){
//     msg.innerText = `🎉 Winner is ${player}`;
//     msgContainer.classList.remove("hide");
// }

// function resetGame(){

//     board = ["", "", "", "", "", "", "", "", ""];
//     currentPlayer = "O";
//     gameActive = true;

//     boxes.forEach(box => {
//         box.innerText = "";
//         box.style.backgroundColor = "";
//     });

//     msgContainer.classList.add("hide");
// }

// resetBtn.addEventListener("click", resetGame);
// playAgainBtn.addEventListener("click", resetGame);