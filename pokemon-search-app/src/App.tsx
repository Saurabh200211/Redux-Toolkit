import React, { useState } from "react";
import { useGetPokemonByNameQuery } from "./features/pokemonApi";

const App: React.FC = () => {
  const [pokemonName, setPokemonName] = useState("pikachu");
  const [submittedName, setSubmittedName] = useState("pikachu");

  const { data, error, isLoading } = useGetPokemonByNameQuery(submittedName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pokemonName.trim()) {
      setSubmittedName(pokemonName.trim().toLowerCase());
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2>Pokémon Search</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          value={pokemonName}
          onChange={(e) => setPokemonName(e.target.value)}
          placeholder="Enter Pokémon name"
          style={{
            padding: "0.5rem",
            borderRadius: "5px",
            border: "1px solid #ccc",
            marginRight: "0.5rem",
          }}
        />
        <button type="submit" style={{ padding: "0.5rem 1rem" }}>
          Search
        </button>
      </form>

      {isLoading && <p>Loading Pokémon...</p>}
      {error && <p style={{ color: "red" }}>Pokémon not found!</p>}

      {data && (
        <div
          style={{
            display: "inline-block",
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "1rem",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={data.sprites.front_default}
            alt={data.name}
            style={{ width: "150px", height: "150px" }}
          />
          <h3 style={{ textTransform: "capitalize" }}>{data.name}</h3>
          <p>
            <strong>Type:</strong>{" "}
            {data.types.map((t: any) => t.type.name).join(", ")}
          </p>
          <p>
            <strong>Abilities:</strong>{" "}
            {data.abilities.map((a: any) => a.ability.name).join(", ")}
          </p>
        </div>
      )}
    </div>
  );
};

export default App;



 
