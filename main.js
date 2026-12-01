
let res = ""

if (process.argv.length > 2) {
    res = "salut " + process.argv[2]+ " !"
}else{
    res = "salut inconnu !"}


console.log(res)