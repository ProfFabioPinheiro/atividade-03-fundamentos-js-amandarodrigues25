function valorDesconto(original, desconto){
    return valorDesconto =  (desconto * original) / 100; 
    
}

function valorFinal(original, n) {
    return valorFinal = original - n;
}

function consulta (original, n, m) {
    console.log(" o valor original do produto é: " + original + " o valor do desconto é de: " + n + " o valor final ficou de: " + m)
}

const original = 100; 
const desconto = 20;

n = valorDesconto(original, desconto);
m = valorFinal(original, n);

consulta(original, n, m);

