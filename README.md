# JCP Advocacia — Landing page de Direito do Trabalhador

Landing page do escritório **João de Carvalho & Pêgo Advocacia** (OAB/DF 34.220),
voltada a trabalhadores que atuaram sem carteira assinada — inclusive como MEI ou PJ.

**No ar em:** https://felipefc100.github.io/jcp-trabalhista/

## Estrutura

```
index.html              página completa
assets/css/style.css    estilos (mobile-first)
assets/js/main.js       checklist interativo, FAQ e animações
assets/img/             logomarca e fotos do advogado
```

## Como rodar localmente

Abra o `index.html` no navegador, ou sirva a pasta:

```bash
python -m http.server 8000
```

## Observações

- Todos os botões apontam para o WhatsApp **(61) 99627-5602**, cada um com uma
  mensagem diferente — dá para saber de qual seção o contato veio.
- O checklist monta a mensagem do WhatsApp já com os itens que a pessoa marcou.
- Conteúdo informativo, nos termos do Provimento 205/2021 da OAB.
