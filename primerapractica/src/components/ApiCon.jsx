import { useState, useEffect } from "react";
import axios from "axios";

const TYPE_COLORS = {  //esto son los tipos son 20 con la appi de https://pokeapi.co/api/v2/type/ si no me cree chequela jsjs 
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
  unknown: "#6C6C6C",
  stellar: "#7C3AED",
};

export default function ApiCon() {
  const [pokemons, setPokemons] = useState([]);
  const [query, setQuery] = useState("");
  const [offset, setOffset] = useState(0);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSearch, setIsSearch] = useState(false);

  const limit = 20;

  const fetchPage = async (newOffset = 0) => {
    setLoading(true);
    setError("");
    try {
      const resp = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${newOffset}`);
      setCount(resp.data.count);
      const details = await Promise.all(
        resp.data.results.map((item) => axios.get(item.url).then((r) => r.data))
      );
      setPokemons(details);
      setOffset(newOffset);
      setIsSearch(false);
    } catch (err) {
      console.error(err);
      setError("No se pudo cargar la lista de Pokémon. Reintenta más tarde.");
      setPokemons([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPage(0);
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      fetchPage(0);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const resp = await axios.get(`https://pokeapi.co/api/v2/pokemon/${trimmed}`);
      setPokemons([resp.data]);
      setCount(1);
      setIsSearch(true);
    } catch (err) {
      console.error(err);
      setPokemons([]);
      setError("No se encontró Pokémon con ese nombre o ID.");
    } finally {
      setLoading(false);
    }
  };

  const prevPage = () => {
    if (offset === 0) return;
    fetchPage(Math.max(0, offset - limit));
  };

  const nextPage = () => {
    if (offset + limit >= count) return;
    fetchPage(offset + limit);
  };

  const getTypeColor = (typeName) => TYPE_COLORS[typeName] || "#777";

  if (loading) {
    return <div className="api-message api-loading">Cargando pokemones...</div>;
  }

  if (error) {
    return <div className="api-message api-error">❌ {error}</div>;
  }

  if (!pokemons.length) {
    return <div className="api-message api-empty">No hay pokémon para mostrar, porque no buscas uno?...</div>;
  }

  return (
    <div className="api-container">
      <h2 className="api-title">Lista de Pokemon</h2>

      <form className="search-row" onSubmit={handleSearch}>
        <input
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar pokemon por nombre o ID..."
        />
        <button className="search-btn" type="submit">Buscar</button>
        <button
          className="search-btn secondary"
          type="button"
          onClick={() => {
            setQuery("");
            fetchPage(0);
          }}
        >
          Reset
        </button>
      </form>

      <div className="pagination-row">
        <button onClick={prevPage} className="page-btn" disabled={isSearch || offset === 0}>
          Anterior
        </button>
        <span className="page-info">
          Página {Math.floor(offset / limit) + 1} de {Math.ceil(Math.max(count, 1) / limit)}
          {isSearch ? " (resultado de búsqueda)" : ""}
        </span>
        <button onClick={nextPage} className="page-btn" disabled={isSearch || offset + limit >= count}>
          Siguiente 
        </button>
      </div>

      <div className="posts-grid">
        {pokemons.map((pokemon) => (
          <article
            key={pokemon.id}
            className="post-card"
            style={{ background: getTypeColor(pokemon.types[0]?.type?.name ?? "unknown") + "22" }}
          >
            <img
              src={pokemon.sprites?.other?.["official-artwork"]?.front_default || pokemon.sprites?.front_default}
              alt={pokemon.name}
              className="post-image"
            />
            <div className="card-content">
              <div className="card-top">
                <h3 className="post-title">{pokemon.name}</h3>
                <span className="post-id">#{pokemon.id}</span>
              </div>
              <div className="types-row">
                {pokemon.types.map((t) => (
                  <span
                    key={t.type.name}
                    className="type-pill"
                    style={{ background: getTypeColor(t.type.name), color: t.type.name === "ice" ? "#111" : "#fff" }}
                  >
                    {t.type.name}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
