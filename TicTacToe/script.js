let boxes = document.querySelectorAll(".btn");
let reset = document.querySelector(".reset");
let turn0= true;
const Winpatterns =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log(box);
        if(turn0){
            box.innerText = "O";
            turn0 = false;
        }
        else{
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled= true;
        checkwinner();
   })
});

const checkwinner = () => {
    Winpatterns.forEach((pattern) => {
        const [a, b, c] = pattern;
        if (boxes[a].innerText && boxes[a].innerText === boxes[b].innerText && boxes[a].innerText === boxes[c].innerText) {
            boxes[a].style.backgroundColor = "green";
            boxes[b].style.backgroundColor = "green";
            boxes[c].style.backgroundColor = "green";
            boxes.forEach((box) => box.disabled = true);
            alert(`Player ${boxes[a].innerText} wins!`);
        }
    });
}

reset.addEventListener("click", () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
        box.style.backgroundColor = "";
    });
    turn0 = true;
});