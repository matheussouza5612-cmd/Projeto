async function testeAPI(opcao, ref) {
    if (ref == null || ref == 0){
        ref = 1
    }
    const genresMovieList = "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=pt-BR&page="+ref+"&sort_by=popularity.desc"
    let escolhido = genresMovieList

    if (opcao == "ID"){
        escolhido = "https://api.themoviedb.org/3/find/"+ref+"?external_source=imdb_id&language=en-US"
    }
    if (opcao == "popularidade"){
        escolhido = "https://api.themoviedb.org/3/movie/popular?language=pt-BR&page=1"
    }
    if (opcao == "lancamento"){
        escolhido = "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=primary_release_date.desc"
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
        console.log(opcao)
        console.log(dados)
        return dados;
}   
testeAPI()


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
    divLancamentos.innerHTML = ""
    let quantosFilmes = 20
    let filmesAtuais = []

    for (let i = 0; filmesAtuais.length < quantosFilmes; i++){
        let pag = await testeAPI("lancamento", i + 1)
        let dataDeAgora = new Date()

        for (let j = 0; j < pag.results.length; j++){
            if (filmesAtuais.length >= quantosFilmes){
                break
            }
            let dataDoFilme = new Date(pag.results[j].release_date)
            
            if ((dataDeAgora - dataDoFilme)/86400000 < 60 || pag.results[i].adult == false){
                filmesAtuais.push(pag.results[j])
                console.log("adicionado filme")
            }
        }
    }


        for (let i = 0; i < filmesAtuais.length; i++){
            let filmeAtual = filmesAtuais[i]
                const divFilmeAtual = document.createElement("div");
                divFilmeAtual.className = "flash-card";
                divLancamentos.appendChild(divFilmeAtual);

                const img = document.createElement("img");
                img.src = "https://image.tmdb.org/t/p/w500" + filmeAtual.poster_path;
                divFilmeAtual.appendChild(img);

                const nome = document.createElement("h3")
                nome.textContent = filmeAtual.title;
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
    let filmesPopulares = await testeAPI("popularidade")
    divDestaques.innerHTML = ""
        for (let i = 0; i < filmesPopulares.results.length; i++){

                const divFilmeAtual = document.createElement("div");
                divFilmeAtual.className = "flash-card";
                divDestaques.appendChild(divFilmeAtual);
        
                const img = document.createElement("img");
                img.src = "https://image.tmdb.org/t/p/w500" + filmesPopulares.results[i].poster_path;
                divFilmeAtual.appendChild(img);

                titulo = document.createElement("h3")
                titulo.textContent = filmesPopulares.results[i].title;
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