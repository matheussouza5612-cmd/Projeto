let listaDeFilmes = [
    {
        nome: "O Espetacular Homem-Aranha",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/gxSsFBCFuDhVQMCuIDoZcmHOqlY.jpg"
    },
    {
        nome: "Avatar: O Caminho da Água",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/hm6nONQOgVpKmRK5YUX9EqfJ0NH.jpg"
    },
    {
        nome: "Crepúsculo",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/e33qJrkBGQHWc93FgIuyYWnmeBQ.jpg"
    },
    {
        nome: "Coringa",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/po6NUzv3AC38yBDCLN0hfppdlAO.jpg"
    }
];

//Tudo da barra de pesquisa aqui
{
const barraDePesquisa = document.getElementById("IDbarraDePesquisa");
const divFilmesEncontrados = document.getElementById("FilmesEncontrados");
    
function digiteONomeDoFilme(){
    divFilmesEncontrados.innerHTML = "";
    if (divFilmesEncontrados.innerHTML === ""){
    const text = document.createElement("p");
    text.textContent = "Digite o nome do filme que deseja encontrar";
    divFilmesEncontrados.appendChild(text);
    }
}

barraDePesquisa.addEventListener("focus", function(){
    digiteONomeDoFilme()
})
barraDePesquisa.addEventListener("blur", function(){
    divFilmesEncontrados.innerHTML = "";
})

barraDePesquisa.addEventListener("input", function(){
    divFilmesEncontrados.innerHTML = "";

    
    for (let i = 0; i < listaDeFilmes.length; i++) {
        //console.log(barraDePesquisa.value);

            if (listaDeFilmes[i].nome.toLowerCase().includes(barraDePesquisa.value.toLowerCase())){
            //console.log("Filme encontrado: " + listaDeFilmes[i].nome);

            const divFilme = document.createElement("div");
            divFilme.className = "flash-card";
            divFilmesEncontrados.appendChild(divFilme);

            const img = document.createElement("img");
            img.src = listaDeFilmes[i].img;
            divFilme.appendChild(img);

            const nomeFilme = document.createElement("h3");
            nomeFilme.textContent = listaDeFilmes[i].nome;
            divFilme.appendChild(nomeFilme);

            const subTexto = document.createElement("h4");
            subTexto.textContent = "teste de subtexto";
            divFilme.appendChild(subTexto);
        }
    }
    if (divFilmesEncontrados.innerHTML === ""){
    const text = document.createElement("p");
    text.textContent = "Nenhum filme encontrado";
    divFilmesEncontrados.appendChild(text);
}
    if (barraDePesquisa.value === ""){
        digiteONomeDoFilme()
    }
})
}


//Tudo sobre os destaques
{
const divDestaques = document.getElementById("destaques")
function adicionarCardsAoDestaque(){
    for (let i = 0; i < listaDeFilmes.length; i++){
        const divFilmeAtual = document.createElement("div");
        divFilmeAtual.className = "flash-card";
        divDestaques.appendChild(divFilmeAtual);


        titulo = document.createElement("h3")
        titulo.textContent = listaDeFilmes[i].nome

        const img = document.createElement("img");
        img.src = listaDeFilmes[i].img;
        divFilmeAtual.appendChild(img);
    }
}

adicionarCardsAoDestaque()
}