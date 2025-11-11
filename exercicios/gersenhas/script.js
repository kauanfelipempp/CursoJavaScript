// Array para armazenar todos os objetos de conta (serviço, usuário, senha)
let contasSalvas = []

let btnAdd = document.getElementById('addConta')
btnAdd.addEventListener('click', addConta)


let select = document.querySelector('select#Bconta')

let res = document.getElementById('res')


select.addEventListener('click', exibirContaSelecionada)


/* --- FUNÇÃO PRINCIPAL DE ADICIONAR CONTA --- */

function addConta() {
    let serv = document.getElementById('idServ')
    let user = document.getElementById('idUsuario')
    let senha = document.getElementById('idSenha')

    if (serv.value.length === 0 || user.value.length === 0 || senha.value.length === 0) {
        alert(' ⚠️ Verifique se inseriu os dados ⚠️')
        return
    }

    const senhaJaExiste = contasSalvas.some(conta => conta.senha === senha.value)

    if (senhaJaExiste) {
        alert('⚠️ ERRO: Esta senha já está salva para outra conta. Por favor, use uma senha diferente.')
        return
    }

    if (senha.value.length<=3) {
        alert(`senha ridicula do carai kkk "${senha.value}"? kkkkkkkk q bgl ridiculo fdpkk`)
    }

    // Cria o objeto de conta
    let novaConta = {
        servico: serv.value,
        usuario: user.value,
        senha: senha.value // Armazena a senha
    }

    //  Adiciona o objeto ao Array. O INDEX no Array será o IDENTIFICADOR.
    contasSalvas.push(novaConta)
    let indexNovo = contasSalvas.length - 1 // O index é o tamanho atual - 1

    //  Adiciona o serviço ao <select>
    let servadd = document.createElement("option")
    servadd.textContent = `Serviço: ${serv.value}`

    servadd.value = indexNovo

    select.appendChild(servadd)

    // Limpa os campos
    serv.value = ''
    user.value = ''
    senha.value = ''
    serv.focus()
}



function exibirContaSelecionada() {

    const indexSelecionado = select.value


    if (indexSelecionado === "") {
        res.innerHTML = "Selecione uma conta salva."
        return
    }


    const conta = contasSalvas[indexSelecionado]

    res.innerHTML = `
        <h3>Detalhes da Conta Selecionada:</h3>
        <p><strong>Serviço:</strong> ${conta.servico}</p>
        <p><strong>Usuário:</strong> ${conta.usuario}</p>
        <p><strong>Senha:</strong> ${conta.senha}</p>
        <p style="color:red;">⚠️ Lembre-se, em um ambiente real, esta senha estaria criptografada!</p>
    `
}