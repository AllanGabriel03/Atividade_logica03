//PEGAR ELEMENTOS DO DOM
const inputIdade = document.querySelector('#idade')
const inputNome = document.querySelector('#nome')
const inputSexo = document.querySelector('#sexo')
const btnVerifica = document.querySelector('#btn-verifica')
const divResultado = document.querySelector('#resultado')

let cont20 = 0
let contMenor18 = 0
let contMaior65 = 0
let entre18e65 = 0
let contMasculino = 0
let contFeminino = 0

btnVerifica.addEventListener('click', (evt) => {

    let nome = (inputNome.value)
    let idade = Number(inputIdade.value)
    let sexo = (inputSexo.value)

    console.log(nome)
    console.log(idade)
    console.log(sexo)

    if (idade < 18){
        contMenor18++
    } else if(idade > 65){
        contMaior65++
    }else{
        entre18e65++
    }

    if(sexo == "feminino"){
        contFeminino++
    }else{
        contMasculino++
    }
´=

    cont20++

    if (cont20 == 3) {
        inpuIdade.setAttribute('disabled', 'disabled')
        inputNome.setAttribute('disabled', 'disabled')
        inputSexo.setAttribute('disabled','disabled')

        divResultado.innerHTML = `Pessoas com idade inferior a 18: ${contMenor18}, acima de 65: ${contMaior65}, entre 18 e 65: ${entre18e65}, Masculino: ${contMasculino}, Feminino: ${contFeminino}`
    }

    inputIdade.value = ''
    inputNome.value = ''
    inputSexo.value = ''
})=
