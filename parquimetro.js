class Parquimetro {
    constructor() {
        this.saldo = 0;
        this.tempopermitido = 0;
        this.tempoinsufisiente = 0;
        this.troco = 0;
}

    inserirValor(valor) {
        document.getElementById("valor").value = "";
        this.saldo += valor;
    }

    calcular() {
        if (this.saldo >= 3.00) {
            this.tempopermitido = 120;
            this.troco = this.saldo - 3.00;
        } else if (this.saldo >= 1.75) {
            this.tempopermitido = 60;
            this.troco = this.saldo - 1.75;
        } else if (this.saldo >= 1.00) {
            this.tempopermitido = 30;
            this.troco = this.saldo - 1.00;
        } else if (this.saldo < 1.00) {
            this.tempopermitido = 0;
        }

     document.getElementById("saldo").textContent =
  "Saldo atual: R$ " + p1.saldo.toFixed(2);
    }
}
const p1 = new Parquimetro();
function calcular() {
    let valorString = document.getElementById("valor").value;
    if (valorString >= 0) {
    p1.inserirValor(parseFloat(valorString));
    p1.calcular();
    document.getElementById("saldo").textContent = "Saldo atual: R$ " + p1.saldo.toFixed(2);  }
    if (p1.tempopermitido === 0) {
        document.getElementById("tempook").textContent = "Saldo insuficiente para calcular o tempo permitido.";
    } 
    else if (p1.tempopermitido >= 120) {
        document.getElementById("tempook").textContent = "Tempo permitido: " + p1.tempopermitido + " minutos(Tempo máximo permitido)."
        document.getElementById("troco").textContent = "Troco: R$ " + p1.troco.toFixed(2);
        document.getElementById("valor").disabled = true;
        document.getElementById("botao").disabled = true;
    } 
    else{
    document.getElementById("tempook").textContent = "Tempo permitido: " + p1.tempopermitido + " minutos";
    document.getElementById("troco").textContent = "Troco: R$ " + p1.troco.toFixed(2);
}
}

