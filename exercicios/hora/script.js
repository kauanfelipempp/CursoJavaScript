var agora = new Date()
var diaSem = agora.getDay()

var getSem = document.getElementById('dSem')
var hje = (getSem.value)


switch (diaSem) {
    case 0:
        getSem.innerHTML='Domingo'
        break

    case 1:
        getSem.innerHTML='Segunda-feira'
        break

    case 2:
        getSem.innerHTML='Terça-feira'
        break

    case 3:
        getSem.innerHTML='Quarta-feira'
        break

    case 4:
        getSem.innerHTML='Hoje eh quinta feira meus bacanos'
        break

    case 5:
        getSem.innerHTML='Sexta-feira'
        break

    case 6:
        getSem.innerHTML='Sabado'
        break

        default:
            getSem.innerHTML='Dia invalido'
            break

}