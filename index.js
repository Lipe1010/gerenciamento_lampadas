let clienteWeb = null
const clienteId = "Esp32FMZ"
clienteWeb = new Paho.MQTT.Client(
    "broker.hivemq.com",
    8884,
    clienteId
)

clienteWeb.connect({
    useSSL: true,
    onSucess: function() {
        alert("Conexão ok!");
    },
    onFailure: function() {
        alert("Falha na conexão!");
    }
})


function ligarLampadaQuarto1() {
    document.getElementById("lp-quarto1").classList.add("acesa");

    const msg = new Paho.MQTT.Message('');
    msg.destinationName = 'esp_fmz_q1_ligar';
    clienteWeb.send(msg)
}

function desligarLampadaQuarto1() {
    document.getElementById("lp-quarto1").classList.remove("acesa");

    const msg = new Paho.MQTT.Message('');
    msg.destinationName = 'esp_fmz_q1_desligar';
    clienteWeb.send(msg)
}

function ligarLampadaQuarto2() {
    document.getElementById("lp-quarto2").classList.add("acesa");

    const msg = new Paho.MQTT.Message('');
    msg.destinationName = 'esp_fmz_q2_ligar';
    clienteWeb.send(msg)
}

function desligarLampadaQuarto2() {
    document.getElementById("lp-quarto2").classList.remove("acesa");

    const msg = new Paho.MQTT.Message('');
    msg.destinationName = 'esp_fmz_q2_desligar';
    clienteWeb.send(msg)
}

function ligarLampadaSala() {
    document.getElementById("lp-sala").classList.add("acesa");

    const msg = new Paho.MQTT.Message('');
    msg.destinationName = 'esp_fmz_s_ligar';
    clienteWeb.send(msg)
}

function desligarLampadaSala() {
    document.getElementById("lp-sala").classList.remove("acesa");

    const msg = new Paho.MQTT.Message('');
    msg.destinationName = 'esp_fmz_s_desligar';
    clienteWeb.send(msg)
}

function ligarLampadaCozinha() {
    document.getElementById("lp-cozinha").classList.add("acesa");

    const msg = new Paho.MQTT.Message('');
    msg.destinationName = 'esp_fmz_c_ligar';
    clienteWeb.send(msg)
}

function desligarLampadaCozinha() {
    document.getElementById("lp-cozinha").classList.remove("acesa");

    const msg = new Paho.MQTT.Message('');
    msg.destinationName = 'esp_fmz_c_desligar';
    clienteWeb.send(msg)
}

function ligarTodasLampadas() {
    ligarLampadaQuarto1();
    ligarLampadaQuarto2();
    ligarLampadaSala();
    ligarLampadaCozinha();
}

function desligarTodasLampadas() {
    desligarLampadaQuarto1();
    desligarLampadaQuarto2();
    desligarLampadaSala();
    desligarLampadaCozinha();
}