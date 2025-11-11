var btnenter = document.getElementById('enter')
btnenter.addEventListener('click', enter)

function enter() {
    var idd = document.getElementById('idade')
    var iddt = Number(idd.value)
    var res = document.getElementById('resultado')

    if (iddt < 16) {

        res.innerHTML = 'Nao vota'

    } else if (iddt < 18 || iddt > 65)

        res.innerHTML = 'Voto opcional'

    else {
        res.innerHTML = 'voto obrigatorio'
    }
}
