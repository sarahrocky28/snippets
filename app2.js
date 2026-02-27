//Fetch API CEP

let cep = "06663250" ;

async function consultarCEP(cep){
    const url = await (await fetch(`https://viacep.com.br/ws/${cep}/json/`)).json();
    console.log(url);
}

console.log(consultarCEP(cep));

let cep = "06663250" ;

async function consultarCEP(cep){
    const url = await (await fetch (`https://viacep.com.br/ws/cep/json/`).json);
    console.log(url);
}

console.log(consultarCEP(cep));
