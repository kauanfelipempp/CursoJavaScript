var botverf = document.getElementById('verif')
botverf.addEventListener('click', verif)

function verif() {
    var velocidade = document.getElementById('vel')
    var res = document.getElementById('sveloc')

    var veltotal = Number(velocidade.value)


    if (veltotal >= 100) {
        res.innerHTML = 'Ta achando q eh o flash porra? tomou multa, idiota do crl'


    } else if (veltotal >= 65) {
        res.innerHTML = 'Voce foi multado!'


    } else if (veltotal <= 0) {
        res.innerHTML = 'Sua velocidade esta como 0, digite um valor para fazer a consulta'


    } else {
        res.innerHTML = 'Parabens, voce estava abaixo do limite de velocidade e nao foi multado!'
    }
}