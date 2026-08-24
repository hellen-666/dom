const html =  document.querySelector('html');

// BUTTONS
const focoBt = document.querySelector('app__card-button--foco');
const curtoBt = document.querySelector('app__card-button--curto');
const longoBt = document.querySelector('app__card-button--longo');
const botaoIniciar = document.querySelector('app__card-primary-button');

//HEADER
const banner = document.querySelector('.app__image');
const titulo = document.querySelector('.app__title');

//TIMER
const displayTempo = document.querySelector('#timer');

focoBt.addEventListener('click', () =>{
    alterarContexto('foco');
})

curtoBt.addEventListener('click', () =>{
    alterarContexto('descanso-curto');
})

longoBt.addEventListener('click', () =>{
    alterarContexto('descanso-longo');
})

function alterarContexto(contexto){
    html.setAttribute ('data-contexto', contexto)
    banner.setAttribute (src', `/imagens/${contexto}.png`)
}