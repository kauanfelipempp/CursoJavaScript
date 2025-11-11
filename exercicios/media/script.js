// dando funcao ao botao
let btnEnter = document.getElementById('enter')
btnEnter.addEventListener('click', enter)

function enter() {
    let nt1 = document.getElementById('nota1')
    let nt2 = document.getElementById('nota2')
    let nt3 = document.getElementById('nota3')
    let mediaGeral = (Number(nt1.value) + Number(nt2.value) + Number(nt3.value)) / 3
    let card = document.querySelector('.card')

    // Remove o conteúdo dinâmico anterior, se existir
    let pfWrapper = document.querySelector('.pf-wrapper')
    if (pfWrapper) {
        pfWrapper.remove()
    }

    if (nt1.value.length == 0 || nt2.value.length == 0 || nt3.value.length == 0) {
        alert('verifique os dados')
    } else {
        let res = document.getElementById('resultado')
        res.innerHTML = `${mediaGeral.toFixed(2)}`

        if (mediaGeral <= 6) {
            // Cria um wrapper para o conteúdo dinâmico para aplicar estilo e organizar
            let wrapper = document.createElement('div')
            wrapper.classList.add('pf-wrapper')

            // Mensagem de instrução (antigo 'burro')
            let instrucao = document.createElement('p')
            instrucao.textContent = 'Parece que você precisa da nota da PF. Digite abaixo para calcular sua nova média:'
            instrucao.classList.add('pf-instr')

            // Input para a nota da PF
            let burronotas = document.createElement('input')
            burronotas.type = 'text'
            // Aplica o mesmo estilo dos inputs originais
            burronotas.classList.add('input-text-style')
            burronotas.setAttribute('placeholder', 'Nota da PF')

            // Botão de calcular PF
            let enter2 = document.createElement('input')
            enter2.type = 'button'
            enter2.value = 'Calcular Média Final'
            enter2.id = 'enter2id'
            enter2.classList.add('dinamicoenter')

            // Resultado da PF
            let res2 = document.createElement('p')
            res2.textContent = 'Sua média final aparecerá aqui'
            res2.id = 'res2'
            res2.classList.add('dinamicores2')

            // Anexa os elementos ao wrapper
            wrapper.appendChild(instrucao)
            wrapper.appendChild(burronotas)
            wrapper.appendChild(enter2)
            wrapper.appendChild(res2)

            // Anexa o wrapper ao final do elemento .card
            card.appendChild(wrapper)

            // Seletor CSS para aplicar o estilo padrão do input[type="text"]
            burronotas.style.cssText = document.querySelector('input[type="text"]').style.cssText


            enter2.addEventListener('click', enter2f)

            function enter2f() {
                if (burronotas.value.length == 0) {
                    alert('verifique os dados')

                } else {
                    let resultado2 = (mediaGeral + Number(burronotas.value)) / 2
                    res2.innerHTML = `${resultado2.toFixed(2)}`
                }
            }
        }
    }
}