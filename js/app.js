// pegar o botão para ver quando o usuário clica nele

document.querySelector('#btnNumero').addEventListener('click', ()=>{
    let numeroSorteado = parseInt(Math.random()*100)
    let parImpar;

    if (numeroSorteado % 2 === 0) {
        parImpar = 'O número é Par'
    } 
    
    else {
        parImpar = 'O número é Ímpar'
    }




    document.querySelector('#divNumero').textContent = numeroSorteado
    document.querySelector('#divResultado').textContent = parImpar
})