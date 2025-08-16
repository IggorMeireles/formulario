const botao = document.getElementById("botao");
var nomeDaEquipe;
var nomeResponsavel;
var telefone;
var dia;
var horarioEscolhido;

function exibirSelect() {

    let selectDia = document.getElementById("primeiroSelect").value;
    dia = selectDia;
    console.log(dia);

    if (dia == "segundaFeira") {
        document.getElementById("divSegunda").style.display = "block";
        document.getElementById("divTerca").style.display = "none";
        document.getElementById("divQuarta").style.display = "none";
        document.getElementById("divQuinta").style.display = "none";
        document.getElementById("divSexta").style.display = "none";
        document.getElementById("divSabado").style.display = "none";
    };

    if (dia == "tercaFeira") {
        document.getElementById("divSegunda").style.display = "none";
        document.getElementById("divTerca").style.display = "block";
        document.getElementById("divQuarta").style.display = "none";
        document.getElementById("divQuinta").style.display = "none";
        document.getElementById("divSexta").style.display = "none";
        document.getElementById("divSabado").style.display = "none";
    };

    if (dia == "quartaFeira") {
        document.getElementById("divSegunda").style.display = "none";
        document.getElementById("divTerca").style.display = "none";
        document.getElementById("divQuarta").style.display = "block";
        document.getElementById("divQuinta").style.display = "none";
        document.getElementById("divSexta").style.display = "none";
        document.getElementById("divSabado").style.display = "none";
    };

    if (dia == "quintaFeira") {
        document.getElementById("divSegunda").style.display = "none";
        document.getElementById("divTerca").style.display = "none";
        document.getElementById("divQuarta").style.display = "none";
        document.getElementById("divQuinta").style.display = "block";
        document.getElementById("divSexta").style.display = "none";
        document.getElementById("divSabado").style.display = "none";
    };

    if (dia == "sextaFeira") {
        document.getElementById("divSegunda").style.display = "none";
        document.getElementById("divTerca").style.display = "none";
        document.getElementById("divQuarta").style.display = "none";
        document.getElementById("divQuinta").style.display = "none";
        document.getElementById("divSexta").style.display = "block";
        document.getElementById("divSabado").style.display = "none";
    };

    if (dia == "sabado") {
        document.getElementById("divSegunda").style.display = "none";
        document.getElementById("divTerca").style.display = "none";
        document.getElementById("divQuarta").style.display = "none";
        document.getElementById("divQuinta").style.display = "none";
        document.getElementById("divSexta").style.display = "none";
        document.getElementById("divSabado").style.display = "block";
    };
};

botao.addEventListener("click", function(event) {
    
    event.preventDefault();

    let nomeDigitado = document.getElementById("nomeEquipe").value;
    let nomeResp = document.getElementById("nomeResponsavel").value;
    let contato = document.getElementById("contato").value;
    nomeDaEquipe = nomeDigitado;
    nomeResponsavel = nomeResp;
    telefone = contato;
});

