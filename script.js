let palavraSecreta = "";
let palavraOculta = [];

let erros = 0;
let maximoErros = 0;
let pontos = 100;

let jogador = "";

let historicoPartidas = [];
let letrasUtilizadas = [];

const config = document.getElementById("configuracao");
const jogo = document.getElementById("jogo");

carregarHistorico();

document
    .getElementById("btnIniciar")
    .addEventListener("click", iniciarJogo);

document
    .getElementById("btnEnviar")
    .addEventListener("click", verificarLetra);

document
    .getElementById("btnReiniciar")
    .addEventListener("click", reiniciar);

document
    .getElementById("letra")
    .addEventListener("keydown", function (e) {

        if (e.key === "Enter") {
            verificarLetra();
        }

    });

document
    .getElementById("palavraSecreta")
    .addEventListener("keydown", function (e) {

        if (e.key === "Enter") {
            iniciarJogo();
        }

    });

function iniciarJogo() {

    jogador =
        document
            .getElementById("nomeJogador")
            .value
            .trim();

    if (jogador === "") {
        jogador = "Anônimo";
    }

    palavraSecreta =
        document
            .getElementById("palavraSecreta")
            .value
            .toUpperCase();

    if (!/^[A-ZÀ-Ú]+$/i.test(palavraSecreta)) {

        alert("Digite apenas letras na palavra secreta.");

        return;
    }

    maximoErros =
        parseInt(
            document
                .getElementById("maxErrosInput")
                .value
        );

    if (isNaN(maximoErros)) {
        maximoErros = 8;
    }

    if (maximoErros > 25) {
        maximoErros = 25;
        document.getElementById("maxErrosInput").value = 25;
    }

    if (maximoErros < 1) {
        maximoErros = 1;
        document.getElementById("maxErrosInput").value = 1;
    }

    palavraOculta = [];
    letrasUtilizadas = [];

    for (let i = 0; i < palavraSecreta.length; i++) {
        palavraOculta.push("_");
    }

    erros = 0;
    pontos = 100;

    document.getElementById("contadorErros").textContent = "0";
    document.getElementById("restantes").textContent = maximoErros;
    document.getElementById("pontos").textContent = "100";

    document.getElementById("historico").innerHTML = "";

    document.getElementById("palavra").textContent =
        palavraOculta.join(" ");

    document.getElementById("letra").disabled = false;
    document.getElementById("btnEnviar").disabled = false;

    config.style.display = "none";
    jogo.style.display = "block";

    document.getElementById("letra").focus();
}

function verificarLetra() {

    let letra =
        document
            .getElementById("letra")
            .value
            .toUpperCase();

    if (!/^[A-ZÀ-Ú]$/i.test(letra)) {

        alert("Digite apenas uma letra.");

        limparCampo();

        return;
    }

    if (letrasUtilizadas.includes(letra)) {

        alert("Essa letra já foi utilizada!");

        limparCampo();

        return;
    }

    letrasUtilizadas.push(letra);

    let encontrou = false;

    for (let i = 0; i < palavraSecreta.length; i++) {

        if (palavraSecreta[i] === letra) {

            palavraOculta[i] = letra;

            encontrou = true;

        }

    }

    if (!encontrou) {

        erros++;

        let desconto =
            Math.ceil(
                100 / palavraSecreta.length
            );

        pontos -= desconto;

        if (pontos < 0) {
            pontos = 0;
        }

        document
            .getElementById("historico")
            .innerHTML += `
            <span class="letra-errada">
                ${letra}
            </span>
        `;
    }

    document.getElementById("palavra").textContent =
        palavraOculta.join(" ");

    document.getElementById("contadorErros").textContent =
        erros;

    document.getElementById("restantes").textContent =
        maximoErros - erros;

    document.getElementById("pontos").textContent =
        pontos;

    limparCampo();

    if (!palavraOculta.includes("_")) {

        finalizar(true);

        return;
    }

    if (erros >= maximoErros) {

        finalizar(false);

    }
}

function limparCampo() {

    const campo =
        document.getElementById("letra");

    campo.value = "";
    campo.focus();
}

function finalizar(venceu) {

    document.getElementById("letra").disabled = true;
    document.getElementById("btnEnviar").disabled = true;

    document
        .getElementById("modalResultado")
        .style.display = "flex";

    document
        .getElementById("resultadoIcone")
        .innerHTML =
        venceu ? "🏆" : "💀";

    document
        .getElementById("resultadoTitulo")
        .innerHTML =
        venceu
            ? "Parabéns!"
            : "Fim de Jogo";

    document
        .getElementById("resultadoTexto")
        .innerHTML =
        venceu
            ? `
            Você venceu!

            <br><br>

            🏆 Pontuação Final: ${pontos}
            `
            : `
            A palavra era:

            <br><br>

            <strong>${palavraSecreta}</strong>

            <br><br>

            🏆 Pontuação Final: ${pontos}
            `;

    salvarPartida(
        venceu
            ? "Vitória"
            : "Derrota"
    );
}

function fecharModal() {

    document
        .getElementById("modalResultado")
        .style.display = "none";
}

function salvarPartida(resultado) {

    historicoPartidas.push({

        jogador: jogador,

        resultado: resultado,

        pontos: pontos,

        data: new Date().toLocaleString()

    });

    localStorage.setItem(
        "historicoForca",
        JSON.stringify(historicoPartidas)
    );

    carregarHistorico();
}

function carregarHistorico() {

    historicoPartidas =
        JSON.parse(
            localStorage.getItem("historicoForca")
        ) || [];

    let html = "";

    historicoPartidas.forEach(partida => {

        const emoji =
            partida.resultado === "Vitória"
                ? "🏆"
                : "💀";

        html += `
        <div class="itemHistorico">

            👤 ${partida.jogador}

            <br><br>

            ${emoji} ${partida.resultado}

            <br>

            🏆 ${partida.pontos} pontos

            <br>

            <small>${partida.data}</small>

        </div>
        `;

    });

    document
        .getElementById("historicoPartidas")
        .innerHTML = html;
}

function reiniciar() {

    document
        .getElementById("modalResultado")
        .style.display = "none";

    document.getElementById("letra").disabled = false;
    document.getElementById("btnEnviar").disabled = false;

    config.style.display = "block";
    jogo.style.display = "none";

    document.getElementById("nomeJogador").value = "";
    document.getElementById("palavraSecreta").value = "";
    document.getElementById("maxErrosInput").value = 8;

    document.getElementById("historico").innerHTML = "";
}

document
    .getElementById("maxErrosInput")
    .addEventListener("input", function () {

        if (this.value > 25) {
            this.value = 25;
        }

        if (this.value < 1) {
            this.value = 1;
        }

    });