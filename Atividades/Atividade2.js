function calcularHipotenusa(cat1, cat2){
    const HipQuadrada = cat1 ** 2 + cat2 ** 2;
    const Hipo = Math.sqrt(HipQuadrada);

    console.log("A hipotenusa do cateto 1: " + cat1 + " o cateto 2: " + cat2 + " é: " + Hipo);
}

calcularHipotenusa(12, 5)