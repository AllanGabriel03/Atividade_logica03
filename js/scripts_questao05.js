let totalPessoas = 0;

let somaSalarioMasculino = 0;
let qtdMasculino = 0;

let mulheres1000a3000 = 0;

let masculino2000 = 0;
let feminino2000 = 0;

document.getElementById("btnCadastrar").addEventListener("click", cadastrarPessoa);
document.getElementById("btnFinalizar").addEventListener("click", finalizarPesquisa);

function cadastrarPessoa(){

    let idade = Number(document.getElementById("idade").value);
    let sexo = document.getElementById("sexo").value.toUpperCase();
    let renda = Number(document.getElementById("renda").value);

    if(sexo == "" || isNaN(renda) || isNaN(idade)){
        alert("Preencha todos os campos.");
        return;
    }

    totalPessoas++;

    // Média do salário masculino
    if(sexo == "M"){
        somaSalarioMasculino += renda;
        qtdMasculino++;
    }

    // Mulheres entre R$1000 e R$3000
    if(sexo == "F" && renda >= 1000 && renda <= 3000){
        mulheres1000a3000++;
    }

    // Pessoas com salário >= 2000
    if(renda >= 2000){
        if(sexo == "M"){
            masculino2000++;
        }else if(sexo == "F"){
            feminino2000++;
        }
    }

    // Limpa os campos
    document.getElementById("idade").value = "";
    document.getElementById("sexo").value = "";
    document.getElementById("renda").value = "";

    document.getElementById("idade").focus();
}

function finalizarPesquisa(){

    let mediaMasculino = 0;

    if(qtdMasculino > 0){
        mediaMasculino = somaSalarioMasculino / qtdMasculino;
    }

    let percMasculino = 0;
    let percFeminino = 0;

    if(totalPessoas > 0){
        percMasculino = (masculino2000 / totalPessoas) * 100;
        percFeminino = (feminino2000 / totalPessoas) * 100;
    }

    document.getElementById("resultado").innerHTML = `
        <h3>Resultado da Pesquisa</h3>

        <p><strong>a)</strong> Pessoas cadastradas: ${totalPessoas}</p>

        <p><strong>b)</strong> Média salarial do sexo masculino: R$ ${mediaMasculino.toFixed(2)}</p>

        <p><strong>c)</strong> Mulheres com renda entre R$ 1.000,00 e R$ 3.000,00: ${mulheres1000a3000}</p>

        <p><strong>d)</strong> Percentual de homens com salário maior ou igual a R$ 2.000,00: ${percMasculino.toFixed(2)}%</p>

        <p><strong>Percentual de mulheres com salário maior ou igual a R$ 2.000,00: ${percFeminino.toFixed(2)}%</strong></p>
    `;
}