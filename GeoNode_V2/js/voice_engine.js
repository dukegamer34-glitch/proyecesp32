/* voice_engine.js */

function activarAlertaVoz(magnitud){

let mensaje = new SpeechSynthesisUtterance(
"Alerta sísmica. Magnitud detectada " + magnitud
);

mensaje.lang = "es-ES";

mensaje.rate = 0.9;

mensaje.pitch = 0.8;

speechSynthesis.speak(mensaje);

}