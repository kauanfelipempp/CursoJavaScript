/*
let num = [7, 3, 0] //o valor das variaveis internas da array eh contado a partir de 0, ou seja, nessa array "let", o 7 eh o valor na posicao 0
num.push(1) //adiciona o valor (n) na ultima "casa" do array
num.length //mostra a quantidade de elementos do array
num.sort() //pega todos os valores e coloca em ordem crescente
console.log(`o primeiro valor do vetor eh ${num[0]}`) //mostra o valor (n) na primeira posicao [0] dentro da array (num)
console.log(`O vetor tem ${num.length} posicoes`)
console.log(`O vetor em ordem crescente eh ${num}`)
console.log(num.indexOf(7)) // indexOf mostra a posicao do valor expressado
*/

/*
let num = [7, 3, 0]
for(let pos=0; pos < num.length; pos++ ){
    console.log(`a posicao ${pos} tem o valor ${num[pos]}`)
}
*/

let num = [7, 3, 0]
num.sort()

for (let pos in num) {
    console.log(`a posicao ${pos} tem o valor ${num[pos]}`)
    console.log(num.indexOf(7))
}

