# Ref: central para criar sites

Padrões de página, animações, bibliotecas, skills e códigos prontos, explicados em palavras simples e com ilustração em cada ficha. Site estático, sem instalação e sem build.

Para abrir, dê dois cliques em `index.html`.

## Onde fica cada coisa

| Arquivo | O que tem |
|---|---|
| `assets/js/data.js` | O acervo: assuntos, fichas, tabelas, links e prints |
| `assets/js/content.js` | Explicações simples, blocos essenciais, tipos de site, estilos, códigos, glossário e checklist |
| `assets/js/demos.js` | As ilustrações animadas |
| `assets/js/app.js` | O funcionamento das telas |
| `assets/css/site.css` e `telas.css` | O visual |
| `assets/ref-img/` | Os prints, em WebP |
| `assets/demo/` | Página isolada onde os códigos prontos rodam |
| `_headers` | Proteções e cache que o Cloudflare aplica |
| `404.html` | Página de endereço errado |

## Adicionar uma ficha nova

1. Abra `assets/js/data.js` e procure o assunto pelo `id`, por exemplo `id: "scroll"`.
2. Dentro de `cards: [ ... ]`, cole este modelo no fim da lista e troque os textos:

```js
{
  num: "8",
  title: "Nome do padrão",
  simple: "Explique em uma frase, como se fosse para um amigo.",
  steps: ["Primeiro acontece isto.", "Depois acontece aquilo."],
  when: "Quando vale a pena usar.",
  avoid: "Quando é melhor não usar.",
  tech: "Como se faz, para quem programa.",
  difficulty: "Baixa",
  img: "assets/ref-img/meu-print.webp",
  links: [{ label: "Ver exemplo", url: "https://..." }]
}
```

Só `title` e `simple` são obrigatórios. A ficha aparece sozinha na busca, nos favoritos e no Montador.

**Ilustração:** é automática. O site lê o texto da ficha e escolhe a cena mais parecida. Para escolher você mesmo, acrescente `demo: "g/pesquisa"` com o nome de qualquer cena de `demos.js`.

**Skill nova:** igual, dentro de `id: "skills"`. Use `ask: "Use a skill X para..."` para a frase pronta de pedido. Em `skills-instaladas`, basta acrescentar uma linha na tabela.

**Termo, código, estilo ou item de checklist:** acrescente uma linha na lista correspondente de `content.js` (`GLOSSARY`, `SNIPPETS`, `STYLES`, `CHECKLIST`).

**Vídeo de referência no topo de um assunto:** no assunto, crie `first: [{ type: "watch", title: "O vídeo de referência", items: [{ code: "CODIGO", scene: "marca/cores-com-nome", label: "Nome", text: "O que observar." }] }]`. O `code` é o pedaço do endereço do Instagram depois de `/p/` ou `/reel/`. O vídeo só carrega depois do clique.

## Publicar no Cloudflare Pages

1. No painel do Cloudflare, abra **Workers & Pages** e crie uma aplicação.
2. Siga o link para continuar em **Pages** e escolha importar um repositório do GitHub.
3. Selecione este repositório e a branch `main`.
4. Deixe o comando de build vazio (se o campo for obrigatório, use `exit 0`) e o diretório de saída na raiz.
5. Clique em **Save and Deploy**. O endereço termina em `.pages.dev`.

Favoritos, projeto e checklist ficam salvos no navegador de quem usa, não no repositório.

## Segurança e velocidade

- O arquivo `_headers` só deixa o navegador executar scripts do próprio site. Se um dia você ligar uma ferramenta externa (medição de visitas, chat, mapa), libere o endereço dela ali, senão ela não funciona.
- Prints novos: prefira WebP com até 1200 px de largura. PNG e JPG também funcionam, só pesam mais.
- Os prints ficam 7 dias guardados no navegador do visitante. Para trocar um, use um nome de arquivo novo.
- O repositório é público: nunca guarde senhas, chaves ou dados de clientes nos arquivos.
