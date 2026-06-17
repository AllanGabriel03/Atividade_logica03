const formDados = document.querySelector('#formulario')
const divResultado = document.querySelector('#resultado')

formDados.addEventListener('submit', evt =>{
    evt.preventDefault()
    const form_num = new FormData(formDados)

    let podeDoar = 0
    let naoPodeDoar = 0

    for(let i = 0; i < 12; i++){
        let nome = (form_num.get('nome'))
        let idade = parseFloat(form_num.get('idade'))
        let peso = parseFloat(form_num.get('peso'))
 
        if(idade > 18 && idade < 60 && peso > 50){
          podeDoar++
          divResultado.innerHTML = `${nome} poderá doar sangue <br>`
        }else{
            naoPodeDoar++
            divResultado.innerHTML = `${nome} NÃO poderá doar sangue <br>`
        }
    }  

    divResultado.innerHTML += `${podeDoar} podem doar, ${naoPodeDoar} não podem doar`

})
                                 
