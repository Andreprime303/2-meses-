// ==============================
// TROCAR DE TELA
// ==============================

function proximaTela(id) {

    const telas = document.querySelectorAll(".tela");

    telas.forEach(tela => {
        tela.classList.remove("ativa");
    });

    document.getElementById(id).classList.add("ativa");

    window.scrollTo(0, 0);
}


// ==============================
// COMEÇAR
// ==============================

function comecar() {

    const musica = document.getElementById("musica");

    musica.play().catch(() => {
        console.log("O navegador bloqueou o autoplay.");
    });

    proximaTela("historia");

    criarCoracoes();
}


// ==============================
// QUIZ
// ==============================

function responder(acertou) {

    const resultado = document.getElementById("resultado");

    if (acertou) {

        resultado.innerHTML =
            "🍦 ACERTOU! Claro que você lembrava! ❤️";

        resultado.style.color = "#a83f61";

        setTimeout(() => {

            proximaTela("sorveteTela");

        }, 1800);

    } else {

        resultado.innerHTML =
            "Hmmmm... tenta de novo 👀";

        resultado.style.color = "#b65c5c";

    }
}


// ==============================
// MEMÓRIAS DO SORVETE
// ==============================

function mostrarMes(mes) {

    const memoria = document.getElementById("memoria");

    if (mes === 1) {

        memoria.innerHTML = `
            <strong>🍓 Primeiro mês</strong><br>
            O começo de uma história que já estava
            ficando especial.
        `;

    }

    if (mes === 2) {

        memoria.innerHTML = `
            <strong>🍦 Segundo mês</strong><br>
            Mais momentos, mais risadas e mais memórias
            para guardar.
        `;

    }

}


// ==============================
// SURPRESA FINAL
// ==============================

function mostrarSurpresa() {

    const frase = document.getElementById("fraseFinal");
    const botao = document.getElementById("botaoFinal");
    const surpresa = document.getElementById("surpresa");

    frase.style.display = "none";

    botao.style.display = "none";

    surpresa.classList.add("mostrar");

    criarMuitosCoracoes();
}


// ==============================
// CORAÇÕES
// ==============================

function criarCoracao() {

    const container =
        document.querySelector(".hearts");

    const heart =
        document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (Math.random() * 15 + 12) + "px";

    heart.style.animationDuration =
        (Math.random() * 3 + 4) + "s";

    container.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 7000);

}


function criarCoracoes() {

    setInterval(() => {

        criarCoracao();

    }, 700);

}


function criarMuitosCoracoes() {

    for (let i = 0; i < 40; i++) {

        setTimeout(() => {

            criarCoracao();

        }, i * 100);

    }

}