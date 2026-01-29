function calcularCursos() {
    const natureza = parseInt(document.getElementById("natureza").value);
    const humanas = parseInt(document.getElementById("humanas").value);
    const linguagens = parseInt(document.getElementById("linguagens").value);
    const matematica = parseInt(document.getElementById("matematica").value);
    const redacao = parseInt(document.getElementById("redacao").value);

    const media = (natureza + humanas + linguagens + matematica + redacao) / 5;

    if(media >= 750) {
        alert("Você passaria em Medicina, Engenharia Aeronáutica, Direito " + "Sua média foi " + media);
    }
    else if(media >= 600 && media < 750) {
        alert("Engenharia Civil, Administração, Psicologia " + "Sua média foi " + media);
    }
    else if(media >= 450 && media < 600) {
        alert("Pedagogia, Letras, Ciências Sociais " + "Sua média foi " + media);
    }
    else {
        alert("Infelizmente, sua nota está abaixo da nota de corte mínima. " + "Sua média foi " +  media);
    }
}