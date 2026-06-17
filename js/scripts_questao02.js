const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

let contador = 0

formDados.addEventListener('submit', evt =>{
    evt.preventDefault()
    const form_num = new FormData(formDados)

    let num = parseFloat(form_num.get('num'))

    for(let i = 1; i < 1000; i++){
        resultado = i % num
        console.log(i)
        console.log(resultado)
 
        if(resultado == 0){
         
         divResultado.innerHTML += `${i}, `
        }
    }   
})
                                 
