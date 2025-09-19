const mario = document.querySelector('.mario');     // Pega a imagem do Mário no CSS
const pipe = document.querySelector('.pipe');       // Pega a imagem do Tubo no CSS

// Passa uma função anônima para a variável jump
const jump = () => {
    mario.classList.add('jump');    // Adiciona a classe no HTML do Mário

    setTimeout(() => {
        mario.classList.remove('jump');     // Remove a classe HTML do Mário quando a animação terminar
    }, 500);
}

// Passa uma função anônima para a variável lopp
const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;       // Define a posução à esquerda (left)
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');       // Pega a propriedade bottom do mário no CSS
    
    if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {      // Se a posição do tubo à esquerda for menor que 120px e maior que 0px e a posição do Mário menor que 80px...
        pipe.style.animation = 'none';      // Para a animação caso o Mário encoste no tubo
        pipe.style.left = `${pipePosition}px`;      // Faz com que o Mário ao encostar no tubo se mantenha na mesma posição

        mario.style.animation = 'none';      // Para a animação caso o Mário encoste no tubo
        mario.style.bottom = `${marioPosition}px`;      // Faz com que o Mário ao encostar no tubo se mantenha na mesma posição

        mario.src = 'img/game-over.png';        // Substitui a imagem do Mário quando o jogo dá game over
        mario.style.width = '75px';     // Ajusta o tamanho da imagem
        mario.style.marginLeft = '50px';        // Ajusta o margin-left da imagem

        clearInterval(loop);        // Encerra o loop
    }

}, 10)

document.addEventListener('keydown', jump);     // Cria o evento para quando pressionar uma tecla chamar a função jump