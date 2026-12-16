# Expanding Cards

Galeria de cards que se expandem ao clicar, com transição suave feita em CSS Flexbox.

**[▶ Ver ao vivo](https://dgduarte7.github.io/mini-expanding-cards/)**

## Como funciona
Os painéis dividem a largura com `flex`. O painel clicado recebe a classe `active` e passa de `flex: 0.5` para `flex: 5`; a transição do CSS faz a animação. O título aparece com um pequeno atraso, depois que o card termina de abrir.

## O que pratiquei
- Seleção de vários elementos com `querySelectorAll` e `forEach`
- Troca de classes com `classList`
- Animação com `transition` e Flexbox
- Responsividade com media query (no celular aparecem só 3 cards)

## Tecnologias
HTML5 · CSS3 · JavaScript (sem bibliotecas)

## Estrutura
```
index.html   estrutura da página
style.css    visual e animações
script.js    interação (comentado linha a linha)
```

## Como rodar
Abra o `index.html` no navegador. Não precisa instalar nada.

## Créditos
Exercício feito a partir do curso **50 Projects in 50 Days** (Brad Traversy e Florin Pop), com comentários e anotações em português.

---
Feito por **Douglas Duarte** · [Outros projetos](https://github.com/Dgduarte7)
