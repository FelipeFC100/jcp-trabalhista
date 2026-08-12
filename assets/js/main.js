/* ==========================================================================
   João de Carvalho & Pêgo Advocacia — interações da landing page
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CHECKLIST INTERATIVO ("Isso já aconteceu com você?")
        Conta os itens marcados e muda a mensagem + o link do WhatsApp.
     ------------------------------------------------------------------------ */
  var checklist = document.getElementById('checklist');
  var contador = document.getElementById('contador');
  var resultado = document.getElementById('resultado');
  var resultadoTexto = document.getElementById('resultado-texto');
  var resultadoBtn = document.getElementById('resultado-btn');

  if (checklist && contador && resultado) {
    var caixas = checklist.querySelectorAll('input[type="checkbox"]');
    var ZAP = 'https://wa.me/5561996275602?text=';

    var atualizar = function () {
      var marcados = 0;
      var itens = [];

      caixas.forEach(function (caixa) {
        if (caixa.checked) {
          marcados++;
          var rotulo = caixa.closest('.checklist__item');
          var texto = rotulo ? rotulo.querySelector('span:last-child') : null;
          if (texto) itens.push('- ' + texto.textContent.trim());
        }
      });

      contador.textContent = 'Você marcou ' + marcados + ' de ' + caixas.length;

      if (marcados >= 2) {
        resultado.classList.add('resultado--ativo');
        resultadoTexto.innerHTML =
          'Marcou ' + marcados + '. Esses são justamente os pontos que a lei olha pra reconhecer ' +
          'que você era empregado. <strong>Vale a pena eu dar uma olhada no seu caso.</strong> ' +
          'É de graça e sem compromisso.';
        resultadoBtn.innerHTML =
          '<svg class="ico-zap" aria-hidden="true"><use href="#i-zap"></use></svg>' +
          'Quero que olhem meu caso agora';

        // Já leva o resumo do checklist na mensagem — o cliente não precisa digitar
        var msg = 'Olá! Vim pelo site. No checklist eu marquei:\n' + itens.join('\n') +
                  '\n\nQuero saber se tenho direito.';
        resultadoBtn.href = ZAP + encodeURIComponent(msg);

      } else if (marcados === 1) {
        resultado.classList.remove('resultado--ativo');
        resultadoTexto.innerHTML =
          'Marcou 1. Um ponto só já pode ser suficiente, dependendo de qual for. ' +
          '<strong>Me conta a sua situação que eu te digo.</strong>';
        resultadoBtn.innerHTML =
          '<svg class="ico-zap" aria-hidden="true"><use href="#i-zap"></use></svg>' +
          'Contar minha situação';
        resultadoBtn.href = ZAP + encodeURIComponent(
          'Olá! Vim pelo site e quero contar minha situação de trabalho.'
        );

      } else {
        resultado.classList.remove('resultado--ativo');
        resultadoTexto.innerHTML =
          'Marcou 2 ou mais? Então vale a pena eu dar uma olhada no seu caso. <strong>É de graça.</strong>';
        resultadoBtn.innerHTML =
          '<svg class="ico-zap" aria-hidden="true"><use href="#i-zap"></use></svg>' +
          'Quero que olhem meu caso de graça';
        resultadoBtn.href = ZAP + encodeURIComponent(
          'Olá! Fiz o checklist do site e quero que analisem meu caso.'
        );
      }
    };

    caixas.forEach(function (caixa) {
      caixa.addEventListener('change', atualizar);
    });

    atualizar();
  }

  /* ------------------------------------------------------------------------
     2. FAQ — abre e fecha (um por vez)
     ------------------------------------------------------------------------ */
  var faq = document.getElementById('faq');

  if (faq) {
    var perguntas = faq.querySelectorAll('.faq__pergunta');

    var fechar = function (item) {
      var botao = item.querySelector('.faq__pergunta');
      var resposta = item.querySelector('.faq__resposta');
      item.classList.remove('aberto');
      botao.setAttribute('aria-expanded', 'false');
      resposta.style.maxHeight = null;
    };

    perguntas.forEach(function (botao) {
      botao.addEventListener('click', function () {
        var item = botao.closest('.faq__item');
        var resposta = item.querySelector('.faq__resposta');
        var estavaAberto = item.classList.contains('aberto');

        faq.querySelectorAll('.faq__item.aberto').forEach(fechar);

        if (!estavaAberto) {
          item.classList.add('aberto');
          botao.setAttribute('aria-expanded', 'true');
          resposta.style.maxHeight = resposta.scrollHeight + 'px';
        }
      });
    });

    // Reajusta a altura aberta quando a tela muda de tamanho
    window.addEventListener('resize', function () {
      faq.querySelectorAll('.faq__item.aberto .faq__resposta').forEach(function (resposta) {
        resposta.style.maxHeight = resposta.scrollHeight + 'px';
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. ANIMAÇÃO DE ENTRADA AO ROLAR
     ------------------------------------------------------------------------ */
  var revelaveis = document.querySelectorAll('.revelar');

  if (revelaveis.length) {
    if ('IntersectionObserver' in window) {
      var observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
            observador.unobserve(entrada.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

      revelaveis.forEach(function (el) { observador.observe(el); });
    } else {
      // Navegador antigo: mostra tudo sem animação
      revelaveis.forEach(function (el) { el.classList.add('visivel'); });
    }
  }

  /* ------------------------------------------------------------------------
     4. ROLAGEM SUAVE COMPENSANDO O CABEÇALHO FIXO
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (evento) {
      var alvo = document.querySelector(link.getAttribute('href'));
      if (!alvo) return;

      evento.preventDefault();
      var cabecalho = document.querySelector('.cabecalho');
      var altura = cabecalho ? cabecalho.offsetHeight : 0;
      var topo = alvo.getBoundingClientRect().top + window.pageYOffset - altura - 8;

      window.scrollTo({ top: topo, behavior: 'smooth' });
    });
  });
})();
