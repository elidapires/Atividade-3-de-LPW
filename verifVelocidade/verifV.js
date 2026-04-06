function analisarVelocidade() {

    let permitida = Number(document.getElementById("velPermitida").value);
    let motorista = Number(document.getElementById("velMotorista").value);
    let mensagem = document.getElementById("mensagem");

    let limiteTolerancia = permitida * 1.2;

    if (motorista <= permitida) {
        mensagem.textContent = "Situação regular (sem multa).";
    } else if (motorista <= limiteTolerancia) {
        mensagem.textContent = "Infração leve.";
    } else {
        mensagem.textContent = "Infração grave.";
    }
}

document.getElementById("btnVerificar").addEventListener("click", analisarVelocidade);