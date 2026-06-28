let contador = 0;

let menores18 = 0;
let maiores65 = 0;
let entre18e64 = 0;
let feminino = 0;
let masculino = 0;

const botao = document.getElementById("btn-verifica");

botao.addEventListener("click", cadastrarPessoa);

function cadastrarPessoa() {

    let nome = document.getElementById("nome").value;
    let idade = Number(document.getElementById("idade").value);
    let sexo = document.getElementById("sexo").value.toUpperCase();

    if (nome === "" || isNaN(idade) || sexo === "") {
        alert("Preencha todos os campos.");
        return;
    }

    // Idade
    if (idade < 18) {
        menores18++;
    } else if (idade >= 65) {
        maiores65++;
    } else {
        entre18e64++;
    }

    // Sexo
    if (sexo === "F") {
        feminino++;
    } else if (sexo === "M") {
        masculino++;
    }

    contador++;

    if (contador < 20) {

        document.getElementById("contador").innerHTML =
            `Pessoa ${contador + 1} de 20`;

        document.getElementById("nome").value = "";
        document.getElementById("idade").value = "";
        document.getElementById("sexo").value = "";

        document.getElementById("nome").focus();

    } else {

        document.getElementById("resultado").innerHTML = `
            <h3>Resultado</h3>

            <p><strong>a)</strong> Menores de 18 anos: ${menores18}</p>

            <p><strong>b)</strong> Pessoas com 65 anos ou mais: ${maiores65}</p>

            <p><strong>c)</strong> Pessoas entre 18 e 64 anos: ${entre18e64}</p>

            <p><strong>d)</strong> Feminino: ${feminino}</p>

            <p><strong>Masculino:</strong> ${masculino}</p>
        `;

        botao.disabled = true;
    }
}