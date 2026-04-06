function calcularParquimetro() {

    let valor = Number(document.getElementById("valor").value);
    let resTempo = document.getElementById("resTempo");
    let resTroco = document.getElementById("resTroco");

    // Verifica valor mínimo
    if (valor < 1) {
        resTempo.textContent = "O valor informado é insuficiente.";
        resTroco.textContent = "";
        return;
    }

    let tempo;
    let troco;

    if (valor >= 3) {
        tempo = 120;
        troco = valor - 3;
    } 
    else if (valor >= 1.75) {
        tempo = 60;
        troco = valor - 1.75;
    } 
    else {
        tempo = 30;
        troco = valor - 1;
    }

    resTempo.textContent = "Tempo liberado: " + tempo + " minutos";
    resTroco.textContent = "Troco disponível: R$ " + troco.toFixed(2);
}

// Evento do botão
document.getElementById("btnConfirmar").addEventListener("click", calcularParquimetro);