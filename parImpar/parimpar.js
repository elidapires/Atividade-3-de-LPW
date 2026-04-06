function checarNumero() {

    let valor = document.getElementById("valor").value;
    let saida = document.getElementById("saida");

    if (valor === "") {
        saida.innerHTML = "Por favor, digite um número.";
        return;
    }

    valor = Number(valor);

    if (valor % 2 === 0) {
        saida.innerHTML = "O número informado é PAR.";
    } else {
        saida.innerHTML = "O número informado é ÍMPAR.";
    }
}