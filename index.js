let boxes = document.querySelectorAll(".box");
let reset_button = document.querySelector("#reset_button");
let newGameBtn = document.querySelector("#newGame");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //to swap between playerX and playerO

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,8,7]
]

let count = 0;

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) { //player X turn
            box.classList.add("col");
            box.innerText = "X";
            turnO = false;
        } else {  //player O turn
            box.classList.remove("col");
            box.innerText = "O";
            turnO = true;
        }
        box.disabled = true;
        count += 1;

        checkWinner();
    })
});

const checkWinner = () => {
    for(let pattern of winPatterns) {
        if((boxes[pattern[0]].innerText == boxes[pattern[1]].innerText) && 
        (boxes[pattern[1]].innerText == boxes[pattern[2]].innerText) && 
        (boxes[pattern[0]].innerText != "" && boxes[pattern[1]].innerText != "" && boxes[pattern[1]].innerText != "")) {
            showWinner(boxes[pattern[0]].innerText);
            break;
        }
    }

    if(count == 9) {
        draw();
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations, the winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    count = 0;
};

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
};

const draw = () => {
    msg.innerText = `The game ended in a DRAW!`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    count = 0;
};

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
    count = 0;
};

const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

newGameBtn.addEventListener("click",resetGame);
reset_button.addEventListener("click",resetGame);
