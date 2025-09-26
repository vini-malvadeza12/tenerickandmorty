import React, { useState, useEffect } from "react";

function App() {
  const [personagem, setPersonagem] = useState(null);
  const [id, setId] = useState(1);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  function buscarPersonagem(id) {
    setCarregando(true);
    setErro(null);

    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error("Personagem não encontrado");
        }
        return resposta.json();
      })
      .then((dados) => {
        setPersonagem(dados);
      })
      .catch((erro) => {
        setErro(erro.message);
        setPersonagem(null);
      })
      .finally(() => {
        setCarregando(false);
      });
  }

  useEffect(() => {
    buscarPersonagem(id);
  }, [id]);

  function proximoPersonagem() {
    setId(id + 1);
  }

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      {carregando && <p>Carregando...</p>}
      {erro && <p style={{ color: "red" }}>Erro: {erro}</p>}

      {personagem && !carregando && (
        <div>
          <img
            src={personagem.image}
            alt={personagem.name}
            style={{ width: "200px", borderRadius: "10px" }}
          />
          <h2>{personagem.name}</h2>
          <p>Status: {personagem.status}</p>
          <p>Espécie: {personagem.species}</p>
          <p>Gênero: {personagem.gender}</p>
        </div>
      )}

      <button onClick={proximoPersonagem}>Próximo</button>
    </div>
  );
}

export default App;
