let count =0

let countdisplay = document.getElementById("count");
let increment = document.getElementById("increase");
let reset = document.getElementById("reset");
let decrement = document.getElementById("decrease");

increment.addEventListener("click", function(){
    count++;
    countdisplay.textContent = count;
});
decrement.addEventListener("click", function(){
    count--;
    countdisplay.textContent = count;
});
reset.addEventListener("click", function(){
    count = 0;
    countdisplay.textContent = count;
});
