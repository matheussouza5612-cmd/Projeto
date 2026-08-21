async function testeAPI(opcao) {
    const genresMovieList = "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc"
    const discoverMovies = "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc"
    
    let escolhido = genresMovieList
    if (opcao == genresMovieList){
        escolhido = genresMovieList
    }
    const resposta = await fetch(
        escolhido,
        {    
        method: "GET",
            headers: {
                "Authorization": 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNGQ4ZmM5MTk3MGI5ZDY3Y2Q0YzQxZTY2ZDY4OTgzMyIsIm5iZiI6MTc4NzI1MTkwNy43MjMsInN1YiI6IjZhODc0Y2MzMTI2NWIzNzJjOWZiODliOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.giktiB_1z_UOP3doi8rsl-20cLMG-UaZ7DPTfoJcrjs'
            }
        }
        )
        const dados = await resposta.json();
        console.log(dados)
        return dados;
}   
testeAPI()

let listaDeFilmes = [
    {
        nome: "O Espetacular Homem-Aranha",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/gxSsFBCFuDhVQMCuIDoZcmHOqlY.jpg",
        ano: 2012,
        mes: "Julho",
        classificacao: "13"
    },
    {
        nome: "Avatar: O Caminho da Água",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/hm6nONQOgVpKmRK5YUX9EqfJ0NH.jpg",
        ano: 2022,
        mes: "Dezembro",
        classificacao: "13"
    },
    {
        nome: "Crepúsculo",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/e33qJrkBGQHWc93FgIuyYWnmeBQ.jpg",
        ano: 2008,
        mes: "Novembro",
        classificacao: "13"
    },
    {
        nome: "Coringa",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/po6NUzv3AC38yBDCLN0hfppdlAO.jpg",
        ano: 2019,
        mes: "Outubro",
        classificacao: "16"
    },
    {
        nome: "A Odisséia",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/xBHCRB7zLIW41w8QskfwJhm32YF.jpg",
        ano: 2026,
        mes: "Julho",
        classificacao: "14"
    },
    {
        nome: "O Cobrador de Dívidas",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/qBKdfIV8YeReAYyzebW7R14vWhe.jpg",
        ano: 2018,
        mes: "Julho",
        classificacao: "18"
    },
    {
        nome: "Borderline",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/sAA2mjpYJFAKydtzG4P4aHC4mZk.jpg",
        ano: 2019,
        mes: "Abril",
        classificacao: "16"
    },
    {
        nome: "A Última Casa",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/AqOwuZ4X0Ssi3LIsYqXNw52IIvW.jpg",
        ano: 2026,
        mes: "Agosto",
        classificacao: "14"
    },
    {
        nome: "A Origem",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/9e3Dz7aCANy5aRUQF745IlNloJ1.jpg",
        ano: 2010,
        mes: "Agosto",
        classificacao: "14"
    },
    {
        nome: "Batman: O Cavaleiro das Trevas",
        img: "https://media.themoviedb.org/t/p/w440_and_h660_face/itmAEE92LNrIdsU5LEHoyksVaY.jpg",
        ano: 2008,
        mes: "Julho",
        classificacao: "12"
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

//Tudo sobre os lançamentos
async function carregarLancamentos(){
    const divLancamentos = document.getElementById("filmesEmLancamento")
    let movies = await testeAPI()
    divLancamentos.innerHTML = ""
        for (let i = 0; i < movies.results.length; i++){
            let ano = movies.results[i].release_date.slice(0,4)

            
                const divFilmeAtual = document.createElement("div");
                divFilmeAtual.className = "flash-card";
                divLancamentos.appendChild(divFilmeAtual);

                const img = document.createElement("img");
                img.src = "https://image.tmdb.org/t/p/w500" + movies.results[i].poster_path;
                divFilmeAtual.appendChild(img);

                const nome = document.createElement("h3");
                nome.textContent = movies.results[i].title;
                divFilmeAtual.appendChild(nome)

                //informações adicionais
                const divInformacoes = document.createElement("div");
                divFilmeAtual.appendChild(divInformacoes);

                let texto = document.createElement("h4")
                texto.textContent = "Alguma coisa"
                divFilmeAtual.appendChild(texto)
                
        }
}

//Tudo sobre os destaques
async function carregarDestaques(){
    const divDestaques = document.getElementById("destaques")
    let movies = await testeAPI()
    divDestaques.innerHTML = ""
        for (let i = 0; i < movies.results.length; i++){

                const divFilmeAtual = document.createElement("div");
                divFilmeAtual.className = "flash-card";
                divDestaques.appendChild(divFilmeAtual);
        
                const img = document.createElement("img");
                img.src = "https://image.tmdb.org/t/p/w500" + movies.results[i].poster_path;
                divFilmeAtual.appendChild(img);

                titulo = document.createElement("h3")
                titulo.textContent = movies.results[i].title;
                divFilmeAtual.appendChild(titulo);

                const divInformacoes = document.createElement("div");
                divFilmeAtual.appendChild(divInformacoes);

                let texto = document.createElement("h4")
                texto.textContent = "";
                divFilmeAtual.appendChild(texto)
        }
    }


const filtroClassificacao = document.getElementById("filtroClassificacao")
let idadeMinima = 18
filtroClassificacao.addEventListener("click",function(){
    console.log(filtroClassificacao.value)
    idadeMinima = filtroClassificacao.value
    preload()
})

function preload(){
    carregarDestaques()
    carregarLancamentos()
}
preload()