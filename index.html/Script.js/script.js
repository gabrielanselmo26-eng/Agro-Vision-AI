function calcularEconomia(){

    const gasto =
    Number(document.getElementById("gasto").value);

    const economia = gasto * 0.20;

    document.getElementById("resultado")
    .innerHTML =
    `Economia estimada: R$ ${economia.toFixed(2)}`;
}

const mensagem =
document.getElementById("mensagem");

const contador =
document.getElementById("contador");

mensagem.addEventListener("input", () => {

    contador.textContent =
    `${mensagem.value.length} / 500`;

});

document
.getElementById("formContato")
.addEventListener("submit", function(e){

    e.preventDefault();

    const nome =
    document.getElementById("nome").value.trim();

    const email =
    document.getElementById("email").value.trim();

    const mensagem =
    document.getElementById("mensagem").value.trim();

    document.getElementById("erroNome").textContent="";
    document.getElementById("erroEmail").textContent="";

    const partes =
    nome.split(" ").filter(p => p.length > 0);

    if(partes.length < 2){

        document.getElementById("erroNome")
        .textContent =
        "Digite nome e sobrenome.";

        return;
    }

    if(
        partes[0].length < 2 ||
        partes[1].length < 2
    ){

        document.getElementById("erroNome")
        .textContent =
        "Nome e sobrenome devem possuir ao menos 2 letras.";

        return;
    }

    const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!regex.test(email)){

        document.getElementById("erroEmail")
        .textContent =
        "Digite um e-mail válido.";

        return;
    }

    if(mensagem.length === 0){

        return;
    }

    document.getElementById("sucesso")
    .textContent =
    "Mensagem validada com sucesso!";

    this.reset();

    contador.textContent =
    "0 / 500";
});