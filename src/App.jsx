import React from "react";
import "./App.css";


function App() {
  return (      <>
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
    </>
  )
}

export default App;
