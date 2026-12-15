/**
 * Aula 3 - jQuery: seletores, eventos e efeitos
 *
 * Este arquivo e carregado por paginas/index.html DEPOIS do jQuery.
 * (Antes ele era um trecho de HTML com tags <script> e carregava o jQuery
 * duas vezes; por isso nunca funcionava como arquivo .js.)
 */
$(document).ready(function () {
  // -----------------------------------------------------------------------
  // 1. Formulario: mostra a mensagem na caixa sem recarregar a pagina.
  //    .text() grava o que foi digitado como TEXTO (nunca como HTML).
  // -----------------------------------------------------------------------
  $("#form-cadastro").on("submit", function (e) {
    e.preventDefault();

    const nome = $("#input-nome").val().trim();
    const email = $("#input-email").val().trim();

    $("#caixa-mensagem")
      .removeClass("d-none")
      .text(`Cadastro recebido: ${nome} (${email})`)
      .hide()
      .fadeIn(300);
  });

  // -----------------------------------------------------------------------
  // 2. Paragrafos que desaparecem ao clicar.
  //    Evolucao do exercicio em sala:
  //      passo 1: $(this).hide();            -> some na hora
  //      passo 2: $(this).fadeOut(3000);     -> some suavemente em 3 s
  //      passo 3 (ativo): fadeOut + muda o fundo do #Pespecial
  // -----------------------------------------------------------------------
  $("p").on("click", function () {
    // Faz o paragrafo clicado desaparecer suavemente em 3 segundos
    $(this).fadeOut(3000);

    // Altera o fundo do elemento com id="Pespecial" para vermelho cereja
    $("#Pespecial").css("background", "#c8102e").css("color", "#ffffff");
  });

  // -----------------------------------------------------------------------
  // 3. Botao que some devagar com fadeOut.
  // -----------------------------------------------------------------------
  $("#btnSumir").on("click", function () {
    $(this).fadeOut("slow");
  });

  // -----------------------------------------------------------------------
  // 4. Botao que troca o fundo da pagina (.css() com varias propriedades).
  //    Segundo clique volta ao fundo branco.
  // -----------------------------------------------------------------------
  let fundoComImagem = false;

  $("#btnCOR").on("click", function () {
    fundoComImagem = !fundoComImagem;

    if (fundoComImagem) {
      // O caminho e relativo a pagina (paginas/index.html) e nao ao .js
      $("body").css({
        "background-image": "url('../Assets/imgs/_.jpeg')",
        "background-size": "cover",
        "background-position": "center",
        "background-repeat": "no-repeat",
        "background-attachment": "fixed",
      });
    } else {
      $("body").css("background-image", "none");
    }
  });
});
