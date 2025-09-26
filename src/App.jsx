import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [id, setId] = useState(1);
  const [personagem, setPersonagem] = useState(null);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then(res => res.json())
      .then(dados => {
        const ultimoEpUrl = dados.episode[dados.episode.length - 1];
        fetch(ultimoEpUrl)
          .then(res => res.json())
          .then(ep => {
            setPersonagem({
              nome: dados.name,
              status: dados.status,
              especie: dados.species,
              genero: dados.gender,
              foto: dados.image,
              ultimoEp: ep.episode + " - " + ep.name
            });
          });
      });
  }, [id]);

  function trocar() {
    if (id < 826) {
      setId(id + 1);
    } else {
      setId(1);
    }
  }

  if (!personagem) return <p>Carregando...</p>;

  return (
    <div>
      <h1>Rick and Morty</h1>
      <img src={personagem.foto} alt={personagem.nome} />
      <h2>{personagem.nome}</h2>
      <p>Status: {personagem.status}</p>
      <p>Espécie: {personagem.especie}</p>
      <p>Gênero: {personagem.genero}</p>
      <p>Último episódio: {personagem.ultimoEp}</p>
      <button onClick={trocar}>Trocar de personagem</button>
    </div>
  );
}

export default App;