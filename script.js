/*
 * Expanding Cards
 * Ao clicar em um painel, ele se expande e os outros encolhem.
 * A animação é feita só no CSS (transição de "flex"); aqui o JS apenas
 * troca qual painel tem a classe "active".
 */

// Todos os painéis de imagem da página
const panels = document.querySelectorAll('.panel')

// Cada painel, ao ser clicado, vira o único ativo
panels.forEach(panel => {
    panel.addEventListener('click', () => {
        removeActiveClasses()
        panel.classList.add('active')
    })
})

// Tira a classe "active" de todos os painéis
function removeActiveClasses() {
    panels.forEach(panel => {
        panel.classList.remove('active')
    })
}
