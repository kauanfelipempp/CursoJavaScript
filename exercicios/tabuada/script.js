var numero = document.getElementById('numero')
var btnGerar = document.getElementById('gerar')
btnGerar.addEventListener('click', gerar)

function gerar() {
    let res = document.getElementById('res')
    let resultado = ''


    let nString = document.getElementById('numero').value

    if (nString.trim() === '') {
        window.alert('ERRO: O campo está vazio. Por favor, insira um valor (pode ser zero ou negativo).')
        res.innerHTML = 'Tabuada:'
        return
    }

    let n = Number(nString)


    res.innerHTML = 'Tabuada:<br>'


    let m = 1

    for (m = 1; m <= 10; m++) {
        let t = n * m

        resultado += n + ' x ' + m + ' = ' + t + '<br>'
    }


    res.innerHTML += resultado
}