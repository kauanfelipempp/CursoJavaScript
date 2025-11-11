var botenter = document.getElementById('confirmar')
botenter.addEventListener('click', confirmar)





function confirmar() {
    var seupais1 = document.getElementById('spais')
    var vocee = document.getElementById('sou')
    var seupais2 = (seupais1.value)


    if (seupais2.toLowerCase() == 'brasil') {

        vocee.innerHTML = ' Você é Brasileiro'

    } else {
        vocee.innerHTML = 'GRINGO SAFADO'
    }

}