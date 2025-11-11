//variaveis e funcoes pros botoes adicionar e finalizar funcionarem
//botao adicionar
let btnAdd = document.getElementById('adicionar')
btnAdd.addEventListener('click', adicionar)

//botao finalizar
let btnFin = document.getElementById('finalizar')
btnAdd.addEventListener('click', finalizar)

var a = 2
var b = 2
function inLista() {
    if (a + b == 4) {
        return true
    } else {
        return false
    }

}


//variavel resultado
let res = document.getElementById('resContent')

function adicionar() {
    let numIn = document.getElementById('numero')
    if (numIn.value.length === 0) {
        alert('voce nao colocou nenhum numero')

    } else if (inLista() === true) {
        res.innerHTML = `ola mundo`

    } else if (inLista() === false) {
        res.innerHTML = `hello world`
    }




    /*else {

        let numInV = Number(document.getElementById('numero').value)
        let numS = []
        let selectadd = document.getElementById('numadds')

        let nvNum = document.createElement('option')
        nvNum.textContent = `${numInV}`

        nvNum.value = numInV
        selectadd.appendChild(nvNum)

       


    }
*/
}
