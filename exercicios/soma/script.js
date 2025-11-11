var botsomar = document.getElementById('somar');
botsomar.addEventListener('click', somar);

function somar() {
    var tn1 = document.getElementById('1');
    var tn2 = document.getElementById('2')
    var res = document.getElementById('res')

    var n1 = Number(tn1.value)
    var n2 = Number(tn2.value)
    var s = n1 + n2

    res.innerHTML = `A soma dos dois valores da ${s}`
}