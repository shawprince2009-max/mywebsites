// =====================================
// Shristi Sorry Website
// Main JavaScript
// =====================================



// Page Loading Effect

window.addEventListener("load",()=>{


console.log("Welcome Shristi ❤️");


});





// =====================================
// Music System
// =====================================


let music=document.getElementById("music");

let playing=false;



function playMusic(){


if(!music){

alert("Music file add karo ❤️");

return;

}



if(playing){


music.pause();

playing=false;


}

else{


music.play();

playing=true;


}


}








// =====================================
// Start Journey Button
// =====================================


function startJourney(){



createHeartExplosion();



setTimeout(()=>{


window.location.href="pages/sorry.html";


},1200);



}









// =====================================
// Gift Animation
// =====================================


function openGift(){



let gift=document.querySelector(".gift-box");



gift.innerHTML="💖";


gift.style.transform="scale(1.5)";



createHeartExplosion();




setTimeout(()=>{


alert(

"Shristi ❤️\n\nA special surprise is waiting for you..."

);


},500);



}








// =====================================
// Heart Explosion
// =====================================


function createHeartExplosion(){



for(let i=0;i<30;i++){



let heart=document.createElement("span");



heart.innerHTML=["❤️","💖","💕","💗","🌸"][

Math.floor(Math.random()*5)

];



heart.style.position="fixed";


heart.style.left="50%";


heart.style.top="50%";


heart.style.fontSize=

Math.random()*30+20+"px";



heart.style.zIndex="999";



document.body.appendChild(heart);




let x=(Math.random()-0.5)*600;

let y=(Math.random()-0.5)*600;



heart.animate([


{

transform:"translate(0,0)",

opacity:1

},


{

transform:`translate(${x}px,${y}px)`,

opacity:0

}


],{


duration:1500,

easing:"ease-out"


});





setTimeout(()=>{


heart.remove();


},1500);



}



}









// =====================================
// Cursor Hearts
// =====================================



document.addEventListener(

"mousemove",

(e)=>{


if(Math.random()>0.85){



let heart=document.createElement("div");


heart.innerHTML="💗";


heart.style.position="fixed";


heart.style.left=e.clientX+"px";


heart.style.top=e.clientY+"px";


heart.style.pointerEvents="none";


heart.style.fontSize="20px";


document.body.appendChild(heart);



heart.animate([


{
transform:"translateY(0)",
opacity:1
},


{
transform:"translateY(-80px)",
opacity:0
}


],{


duration:1000


});



setTimeout(()=>{

heart.remove();

},1000);



}



}

);








// =====================================
// Console Message
// =====================================


console.log(

"Made with ❤️ only for Shristi"

);