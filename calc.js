const display = document.querySelector('#display');


const numbutton = document.querySelectorAll('.display');
numbutton.forEach(button => {
button.addEventListener("click", (event)=>{
display.value += event.target.textContent
} )
} )
const numC = document.querySelector('.displayC');
numC.addEventListener( "click", () =>{
  display.value = "";
} )
const numCal = document.querySelector('.displayCal');
numCal.addEventListener( "click", () =>{
  display.value = eval(display.value);
} )
const numX = document.querySelector('.displayX');
numX.addEventListener( "click", (event) =>{
  display.value = display.value.slice(0,-1);
} )