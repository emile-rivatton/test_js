const action = {
    'add' : add,
    'sou' : sou,
    'mul' : mul,
}
let res = 0

function add(list) {
    res = 0
    list.forEach(item => {res += +item})
    return res
}

function sou(list) {
    res = 0
    list.forEach(item => {res -= +item})
    return res
}

function mul(list) {
    res = 1
    list.forEach(item => {res *= +item})
    return res
}





if (process.argv.length <3){
    console.log("0")
}else{
    const calcul = process.argv.slice(2)
    console.log(action[calcul[0]](calcul.slice(1)))
}