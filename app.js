let listaDeNumerosSorteados = []
let numeroMaximoQuePodeSerSorteado = 10
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
//let titulo = document.querySelector ('h1');
//titulo.innerHTML = 'Jogo do Número Secreto!';

//let paragrafo = document.querySelector ('p');
//paragrafo.innerHTML = 'Escolha um número entre 0 em 10';

//Sempre que temos padrão de código ou um código muito parecido,
//onde apenas alguns detalhes são modificados, podemos isolar
//esse comportamento em uma função.

function verificarChute (){
    let chute = document.querySelector ('input').value;
    console.log (numeroSecreto== chute);
    console.log (numeroSecreto);
    
    if (chute == numeroSecreto){
        let palavratentativa = tentativas > 1 ? 'tentativas!' : 'tentativa!'
        let mensagemTentativa = `Parabéns você acertou o número secreto com ${tentativas} ${palavratentativa} `;
        exibirTextoNaTela ( 'h1', 'Acertou!!');
        exibirTextoNaTela ( 'p', mensagemTentativa );
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if ( chute > numeroSecreto){
            exibirTextoNaTela ('p' , 'O número secreto é menor!');
        } else {
            exibirTextoNaTela ('p' , 'O número secreto é maior!');
        } 
        tentativas++;
        limparCampo ();
    }
     
    
}
function limparCampo (){
        chute = document.querySelector ('input');
        chute.value = '';
    }

function novoJogo (){
    limparCampo();
  numeroSecreto =  gerarNumeroAleatorio();
    tentativas = 1;
    document.getElementById('reiniciar').setAttribute('disabled',true);
    mensagemInicial();
}

function mensagemInicial(){
    exibirTextoNaTela ('h1', 'Jogo do Número Secreto!');
    exibirTextoNaTela ('p', 'Escolha um número entre 0 e 10');
}


//função sem parametro e sem retorno

function exibirTextoNaTela (tag, texto){
let campo = document.querySelector (tag);
campo.innerHTML = texto;
responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}
//função com parâmetros mas, sem retorno

exibirTextoNaTela ('h1', 'Jogo do Número Secreto!');
exibirTextoNaTela ('p', 'Escolha um número entre 0 e 10');

function gerarNumeroAleatorio (){
    let numeroEscolhido = parseInt(Math.random() * numeroMaximoQuePodeSerSorteado + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == numeroMaximoQuePodeSerSorteado) {
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio ();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log (listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}
//sem parêmetro mas possui algum retorno
