const botao = document.getElementById("btnGerar");
let listaAlunosCadastrados = [];

botao.addEventListener("click", function() {
 
    if (document.getElementById("nome").value === "") {
        alert("Por favor, digite o nome do aluno!");
        return;
    }
    gerarGrafico();
    cadastrarAluno();
});

function gerarGrafico() {
    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let nota3 = Number(document.getElementById("nota3").value);
    let nota4 = Number(document.getElementById("nota4").value);

    let media = (nota1 + nota2 + nota3 + nota4) / 4;
    const canvas = document.getElementById("grafico");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const fator = 20;
    let altura1 = nota1 * fator;
    let altura2 = nota2 * fator;
    let altura3 = nota3 * fator;
    let altura4 = nota4 * fator;
    let alturaMedia = media * fator;

   
    ctx.fillStyle = "yellow"; ctx.fillRect(10, 250 - altura1, 80, altura1);
    ctx.fillStyle = "green";  ctx.fillRect(100, 250 - altura2, 80, altura2);
    ctx.fillStyle = "blue";   ctx.fillRect(200, 250 - altura3, 80, altura3);
    ctx.fillStyle = "black";  ctx.fillRect(300, 250 - altura4, 80, altura4);
    ctx.fillStyle = "brown";  ctx.fillRect(400, 250 - alturaMedia, 80, alturaMedia);

    
    ctx.fillStyle = "black";
    ctx.font = "18px Arial";
    ctx.fillText("Nota 1", 25, 270);
    ctx.fillText("Nota 2", 115, 270);
    ctx.fillText("Nota 3", 215, 270);
    ctx.fillText("Nota 4", 315, 270);
    ctx.fillText("Média", 415, 270);

    ctx.fillText(nota1, 35, 240 - altura1);
    ctx.fillText(nota2, 125, 240 - altura2);
    ctx.fillText(nota3, 225, 240 - altura3);
    ctx.fillText(nota4, 325, 240 - altura4);
    ctx.fillText(media.toFixed(1), 415, 240 - alturaMedia);
}

function cadastrarAluno() {
    let nome = document.getElementById("nome").value;
    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let nota3 = Number(document.getElementById("nota3").value);
    let nota4 = Number(document.getElementById("nota4").value);

    let media = (nota1 + nota2 + nota3 + nota4) / 4;
    
    
    let status = media >= 7 ? "Aprovado 💯" : "Reprovado 😡";

    const novoAluno = {
        nome: nome,
        media: media.toFixed(1),
        status: status 
    };

    listaAlunosCadastrados.push(novoAluno);
    exibirLista();

    
    document.getElementById("nome").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
    document.getElementById("nota3").value = "";
    document.getElementById("nota4").value = "";
}

function exibirLista() {
    const ul = document.getElementById("ulAlunos");
    ul.innerHTML = "";

    listaAlunosCadastrados.forEach((aluno) => {
        let li = document.createElement("li");
        li.textContent = `Aluno: ${aluno.nome} | Média: ${aluno.media} | Status: ${aluno.status}`;
        
        
        li.style.color = aluno.status.includes("Aprovado") ? "green" : "red";
        
        ul.appendChild(li);
    });
}