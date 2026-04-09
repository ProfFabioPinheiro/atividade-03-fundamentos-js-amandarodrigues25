function boasVindas (nome, hora) {

    if ( hora >= 5 && hora <= 12) {
        console.log("Bom Dia");
    } else if ( hora > 12 && hora <= 18 ) {
        console.log("Boa Tarde");

    } else if ( hora >= 0 && hora < 5 || hora > 18 && hora <= 23) {
        console.log("Boa Noite");
    }

    console.log(nome);

}

const nome = "Amanda";
const hora = 14;

boasVindas(nome, hora);