const divResultado = document.querySelector('#resultado')

let contador = 0

for(let i = 1; i < 1000; i++){
       resultado = i % 7

       if(resultado == 0){
        contador++
        divResultado.innerHTML = `${contador}`
       }
                                          
}