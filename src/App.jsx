import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0)
useEffect(() =>{ 
  function aparecerPersonagem(id) {
    fetch("https://rickandmortyapi.com/api/character/" + id)
      .then(resposta => resposta.json())
      .then(dados => {
        return fetch(dados.episode[dados.episode.length - 1])
          .then(res => res.json())
          .then(ep => {
            return {nome: dados.name,status: dados.status, especie: dados.species,genero: dados.gender,foto: dados.image,ultimoEp: ep.episode + " - " + ep.name
            };
          });
      })
      .then(personagem => setCharacter(personagem))
      .catch(erro => console.log("Erro:", erro));
  }
})







function proximoPersonagem() {
if (count >= 826) {
  setCount(1);
}else {
  setCount(count + 1);
}
}

  return (      <div className="englobar">
    <div className="title">
      <h1>Personagem</h1>
    </div>
    <div className="Container"> 
    <div className="card">
          <img className="card-img"
            src="https://rickandmortyapi.com/api/character/avatar/227.jpeg"
            alt="Personagem Exemplo"
          />
          <h2>Mitch</h2>
          <p>Status: Vivo</p>
          <p>Espécie: Humano</p>
          <p>Gênero: Masculino</p>
          <p>Último episódio que aparece: Episódio 10</p>
        </div>
        </div>
        
    <button onClick={proximoPersonagem}>proximo</button>
    </div>
  )
}

export default App;
