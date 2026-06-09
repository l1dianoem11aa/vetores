let idades = [];
let maior;
let posicao = 0;

for (let i = 0; i < 4; i++) {
    idades[i] = Number(prompt("Digite a idade da pessoa " + (i + 1) + ":"));

    if (i === 0) {
        maior = idades[i];
    } else if (idades[i] > maior) {
        maior = idades[i];
        posicao = i;
    }
}

document.write("Idades digitadas: " + idades + "<br>");
document.write("Maior idade: " + maior + "<br>");
document.write("Posição da maior idade: " + posicao);