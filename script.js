const painel = document.getElementById("display");

let array = [];
let numero = "";
let acabouDeCalcular = false;

function adicionarDigito(digito) {
    if (acabouDeCalcular) {
        painel.value = "";
        array = [];
        acabouDeCalcular = false;
    }

    painel.value += digito;
    numero += digito;
}

function um() { adicionarDigito("1"); }
function dois() { adicionarDigito("2"); }
function tres() { adicionarDigito("3"); }
function quatro() { adicionarDigito("4"); }
function cinco() { adicionarDigito("5"); }
function seis() { adicionarDigito("6"); }
function sete() { adicionarDigito("7"); }
function oito() { adicionarDigito("8"); }
function nove() { adicionarDigito("9"); }
function zero() { adicionarDigito("0"); }

function decimal() {
    if (acabouDeCalcular) {
        painel.value = "";
        array = [];
        acabouDeCalcular = false;
    }

    if (numero.includes(".")) return;

    if (numero === "") {
        numero = "0.";
        painel.value += "0.";
        return;
    }

    numero += ".";
    painel.value += ".";
}

function prepararOperacao(novoOperador) {
    if (acabouDeCalcular) {
        acabouDeCalcular = false;
    }

    if (numero === "") return;

    array.push(Number(numero));
    array.push(novoOperador);
    painel.value += novoOperador;
    numero = "";
}

function somar() { prepararOperacao("+"); }
function subtrair() { prepararOperacao("-"); }
function multi() { prepararOperacao("*"); }
function divi() { prepararOperacao("/"); }

function limparTudo() {
    array = [];
    numero = "";
    acabouDeCalcular = false;
    painel.value = "";
}

function apagarUltimo() {
    if (acabouDeCalcular) {
        limparTudo();
        return;
    }

    if (numero.length > 0) {
        numero = numero.slice(0, -1);
        painel.value = painel.value.slice(0, -1);
        return;
    }

    if (array.length >= 2) {
        const ultimoToken = array[array.length - 1];

        if (typeof ultimoToken === "string") {
            array.pop();
            const numeroAnterior = array.pop();
            numero = String(numeroAnterior);
            painel.value = painel.value.slice(0, -1);
        }
    }
}

function calcularSequencia(tokens) {
    let total = tokens[0];

    for (let i = 1; i < tokens.length; i += 2) {
        const op = tokens[i];
        const proximoNumero = tokens[i + 1];

        if (op === "+") {
            total += proximoNumero;
        } else if (op === "-") {
            total -= proximoNumero;
        } else if (op === "*") {
            total *= proximoNumero;
        } else if (op === "/") {
            if (proximoNumero === 0) {
                return { erro: "Impossível dividir por 0." };
            }
            total /= proximoNumero;
        }
    }

    return { erro: null, total };
}

function igual() {
    if (numero === "" || array.length === 0) return;

    array.push(Number(numero));

    const resultado = calcularSequencia(array);

    if (resultado.erro) {
        window.alert(resultado.erro);
        limparTudo();
        return;
    }

    painel.value += ` = ${resultado.total}`;

    array = [];
    numero = String(resultado.total);
    acabouDeCalcular = true;
}











