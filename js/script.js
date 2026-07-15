const botao = document.getElementById("start");
const loading = document.getElementById("telacarregando");
const progresso = document.getElementById("progresso");

const imagem = document.getElementById("imagem");

const continueSound = document.getElementById("continueSound");

botao.addEventListener("click", () => {

    continueSound.play();

    menu.style.display = "none";

    loading.classList.add("ativo");

    iniciarLoading();

});

function iniciarLoading() {

    let porcentagem = 0;

    progresso.style.width = "0%";

    const carregar = setInterval(() => {

        porcentagem++;

        progresso.style.width = porcentagem + "%";

        if (porcentagem >= 100) {

            clearInterval(carregar);

            loading.classList.remove("ativo");

            imagem.classList.add("ativo");

        }

    }, 0.0);

}