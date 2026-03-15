/* mqtt_handler.js */

const broker = "wss://test.mosquitto.org:8081";

const topic = "geonode/magnitud";

const client = mqtt.connect(broker);


client.on("connect", function () {

console.log("MQTT conectado");

});


client.on("message", function (topic, message) {

let valor = message.toString();

console.log("Magnitud recibida:", valor);

actualizarMagnitud(valor);

if(valor >= 4){

activarAlertaVoz(valor);

}

});


client.subscribe(topic);