
let a = 20 // global variable 
function fun1() {
    let  b = 1 // local varibale
    for (i = 1; i <= 10 ; i++){}
        console.log(a+b)
        console.log(`i value = ${i}`); //error block scope 
    
}
fun1()
console.log(b)
