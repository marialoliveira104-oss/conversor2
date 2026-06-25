function converter(){
    let opcao, valor, total;
    const resultado = document.getElementById("resultado");

    opcao = parseInt(document.getElementById("txtopcao").value);
    valor = parseFloat(document.getElementById("txtvalor").value);

    if (isNaN(valor)) {
        resultado.innerHTML = "Digite um valor válido antes de converter.";
        return;
    }

    switch(opcao){
    case 1:
        total = valor / 5.21;
        resultado.innerHTML ="Resultado US$ "+total.toFixed(2);

        break;
    case 2:
        total = valor / 5.91;
        resultado.innerHTML ="Resultado € "+total.toFixed(2);
        
        break;
    }
}