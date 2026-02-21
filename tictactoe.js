let boxes = document.querySelectorAll(".box");
let resetbutton = document.querySelector("#reset");
let newGameBtn = document.querySelector("#newgame");
let msgContainer = document.querySelector(".msgContainer");
let msg = document.querySelector("#msg");


let turnO = true;  //playerX, playerO

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame =()=>{
    turnO = true;
    enableButton();
    msgContainer.classList.add("hide");
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnO){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled = true;

        checkWinner();
    });
});

const checkWinner= () =>{
    for(let pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val !="" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                console.log("winner", pos1Val);
                showWinnner(pos1Val);

            }
        }
    }
};

const disableButton=()=>{
    for(let box of  boxes){
        box.disabled=true;
    }
}

const enableButton=()=>{
    for(let box of  boxes){
        box.disabled=false;
        box.innerText = "";
    }
}

const showWinnner=(winnner)=>{
    msg.innerHTML = `Congratulations, the winner is ${winnner}`;
    msgContainer.classList.remove("hide");
    disableButton();
};

newGameBtn.addEventListener("click", resetGame);
resetbutton.addEventListener("click", resetGame);