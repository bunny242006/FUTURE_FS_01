// Typing animation

const text = "Aspiring Software Developer";
let index = 0;

function typeEffect(){

if(index < text.length){

document.getElementById("typing").innerHTML += text.charAt(index);

index++;

setTimeout(typeEffect,100);

}

}

typeEffect();


// Contact message alert

document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Message sent successfully!");

});