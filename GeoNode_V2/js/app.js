/* ACTUALIZAR MAGNITUD SOLO CUANDO LLEGA DATO */

function actualizarMagnitud(valor){

const nivel = document.getElementById("nivel");

nivel.innerText = valor;

if(valor >= 4){

document.body.classList.add("temblor");

}else{

document.body.classList.remove("temblor");

}

}


/* MATRIX BACKGROUND */

const canvas = document.getElementById("matrixCanvas");

const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letras = "01";

const fontSize = 16;

const columnas = canvas.width / fontSize;

const drops = [];

for(let x=0;x<columnas;x++){

drops[x]=1;

}


function draw(){

ctx.fillStyle="rgba(0,0,0,0.05)";
ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="#00ff9d";
ctx.font=fontSize+"px monospace";

for(let i=0;i<drops.length;i++){

let text = letras.charAt(Math.floor(Math.random()*letras.length));

ctx.fillText(text,i*fontSize,drops[i]*fontSize);

if(drops[i]*fontSize > canvas.height && Math.random() > 0.975){

drops[i]=0;

}

drops[i]++;

}

}

setInterval(draw,33);