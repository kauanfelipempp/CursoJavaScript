// dando funcao ao botao
let btnEnter = document.getElementById('enter')
btnEnter.addEventListener('click', enter)


function enter() {
    valNum = document.getElementById('numero')

    if (valNum.value.length == 0) {
        alert('valor nao inserido')
    } else {
        res = document.getElementById('resultado')
        resultado = Number(valNum.value)**0.5

        
        res.innerHTML=`${resultado}`

        

    }
}