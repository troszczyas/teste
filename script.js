document.addEventListener("DOMContentLoaded", function () {

    // ---------- MODO NEON ----------
    const body = document.body;
    const botaoNeon = document.getElementById("botaoNeon");

    botaoNeon.addEventListener("click", function () {
        body.classList.toggle("neon");

        botaoNeon.textContent = body.classList.contains("neon")
            ? "Desativar Modo Neon"
            : "Ativar Modo Neon";
    });

    // ---------- GIF AO PASSAR O MOUSE E CLIQUE ----------
    const imagem = document.getElementById("gifImagem");
    const botaoGif = document.getElementById("botaoGif");

    let gifAtivo = false; // controla se o GIF está “travado” pelo botão

    // Hover: só funciona se o GIF não estiver travado
    imagem.addEventListener("mouseenter", function() {
        if (!gifAtivo) {
            imagem.src = imagem.dataset.gif;
        }
    });

    imagem.addEventListener("mouseleave", function() {
        if (!gifAtivo) {
            imagem.src = imagem.dataset.static;
        }
    });

    // Clique no botão: alterna GIF/trava
    botaoGif.addEventListener("click", function() {
        if (gifAtivo) {
            // GIF estava ativo → volta para estático
            imagem.src = imagem.dataset.static;
            botaoGif.textContent = "Ativar GIF";
            gifAtivo = false;
        } else {
            // GIF estava inativo → ativa GIF
            imagem.src = imagem.dataset.gif;
            botaoGif.textContent = "Parar GIF";
            gifAtivo = true;
        }
    });

    // ---------- Precarrega GIF ----------
    const preload = new Image();
    preload.src = imagem.dataset.gif;

});