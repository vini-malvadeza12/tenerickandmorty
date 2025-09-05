function App() {
  const character = {
    name: "Jesus Cristo",
    status: "vivo",
    species: "humano",
    gender: "Masculino",
    image: "https://rickandmortyapi.com/api/character/avatar/608.jpeg",
  };

  return (
    <div style={{ maxWidth: 400, margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
      <img src={character.image} alt={character.name} style={{ width: "100%", borderRadius: 8 }} />
      <h2>{character.name}</h2>
      <p><strong>Status:</strong> {character.status}</p>
      <p><strong>Espécie:</strong> {character.species}</p>
      <p><strong>Gênero:</strong> {character.gender}</p>
    </div>
  );
}

export default App;
