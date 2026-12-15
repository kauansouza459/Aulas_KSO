/**
 * Aula 6 - Leitura de formulario com jQuery
 *
 * Carregado UMA unica vez por paginas/index.html, depois do jQuery.
 */
$(document).ready(function () {
  $("#form-cadastro").on("submit", function (e) {
    e.preventDefault();

    const nome = $("#input-nome").val().trim();
    const email = $("#input-email").val().trim();

    // Nome e e-mail vem do usuario, entao entram como TEXTO.
    // Usar .html() com esses valores permitiria injetar tags/scripts na pagina (XSS).
    // Cada pedaco e criado com .text() (ou createTextNode) e so depois anexado.
    $("#caixa-mensagem")
      .empty()
      .append(
        document.createTextNode("Lido: "),
        $("<strong>").text(nome),
        document.createTextNode(` (${email})`),
      )
      .removeClass("d-none");
  });
});
