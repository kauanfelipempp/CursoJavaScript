// dando uam função pro botão "Contar"
var btnContar = document.getElementById('contar')
btnContar.addEventListener('click', contar)

function contar() {
    var vInicio = Number(document.getElementById('inicio').value)
    var vFim = Number(document.getElementById('fim').value)
    var vPasso = Number(document.getElementById('passo').value)
    var vRes = document.getElementById('res')

    if (vInicio === 0 || vFim === 0 || vPasso === 0) {
        window.alert('voce nao definiu os valores base')
    }

    vRes.innerHTML = 'Contando'

    var resultado = ''
    var c

    if (vInicio < vFim) {
        for (c = vInicio; c <= vFim; c += vPasso)
            resultado += ' ' + c + ' 👉'
        
    } else if (vInicio > vFim) {

        for (c = vInicio; c >= vFim; c -= vPasso)
            resultado += ' ' + c + ' 👉'

    } else {
        resultado = ' ' + vInicio + ' 👉' // Exibe apenas o número de início/fim
    }
    resultado += ' FIM! 🏁'
    vRes.innerHTML += resultado





}