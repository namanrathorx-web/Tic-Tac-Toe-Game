let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGamebtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container")
let para = document.querySelector("#msg");
let turnO = true;

const winnerPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () => {
    turnO = true;
    enablebox();
    msgContainer.classList.add("hide");
};

const showDraw = () => {
    para.innerText = "It's a Draw!";
    msgContainer.classList.remove("hide");
    disablebox();
};


boxes.forEach((box)=>{
   box.addEventListener("click",() =>{
    console.log("box was clicked");
    if(turnO){
        box.innerText = "O";
        turnO = false;
    }
    else{
        box.innerText = "X";
        turnO = true;
    }
     box.disabled = true;
     checkWinner();
   });
});

    const disablebox = () => {
        for(let box of boxes){
            box.disabled = true;
        }
    };
    const enablebox = () => {
        for(let box of boxes){
            box.disabled = false;
            box.innerText = "";
        }
    };

const showWinner = (winner) => {
  msg.innerText = `Congratulations! Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disablebox();
}


const checkWinner = () => {
    let isDraw = true;
    for(let pattern of winnerPattern){

        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;
           
        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                console.log("Winner!",pos2val);
                showWinner(pos1val);
            }
        }
    }
    // Check for draw
    for(let box of boxes){
        if(box.innerText === ""){
            isDraw = false;
            break;
        }
    }

    if(isDraw){
        showDraw();
    }


};

newGamebtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click",resetGame);


    
