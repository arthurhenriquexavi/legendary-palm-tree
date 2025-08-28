function copiarNumero() {
  const numero = '11939007167';
  navigator.clipboard.writeText(numero)
    .then(() => alert('Número copiado: ' + numero))
    .catch(() => alert('Erro ao copiar número'));
}

function trocarSecao(botaoClicado) {
  const id = botaoClicado.getAttribute('variavel');

  const botoes = document.querySelectorAll('.menu li');
  botoes.forEach(botao => botao.classList.remove('active'));

  botaoClicado.classList.add('active');

  const secoes = document.querySelectorAll('.secao');
  secoes.forEach(secao => secao.classList.remove('ativa'));

  const secaoAtiva = document.getElementById(id);
  if (secaoAtiva) {
    secaoAtiva.classList.add('ativa');
  }
}

function mudarIdioma(idioma) {
  const legendas = document.querySelectorAll('.legenda');

  legendas.forEach(p => {
    if (idioma === 'pt') {
      p.textContent = p.getAttribute('data-pt');
    } else if (idioma === 'en') {
      p.textContent = p.getAttribute('data-en');
    }
  });

}


