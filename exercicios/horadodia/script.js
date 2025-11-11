function carregar() {
    var pg = new Date()
    var horario = pg.getHours()
    var exibir = document.getElementById('Hora')
    var img = document.getElementById('imagem')
    var titulo = document.getElementById('titulo')
    horario = 22


    //mostrando o horario
    exibir.innerHTML = `${horario} `

    if (horario >= 0 && horario < 12) {
        //BOM DIA
        img.src = './imagens/manha.jpg'
        document.body.style.background = ' black'

    } else if (horario >= 12 && horario < 18) {
        //BOA TARDE
        img.src = './imagens/tarde.jpg'
        document.body.style.background = 'orange'


    } else {
        img.src = './imagens/noite.avif'
        document.body.style.background = '#181616'
        titulo.style.color = 'white'
        
        //BOA NOITE 
    }
}




// trocando o estilo do site de acordo com o horario

