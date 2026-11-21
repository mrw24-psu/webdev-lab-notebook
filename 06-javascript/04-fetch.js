const pokemonColors = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#d95652",
  poison: "#ea7ce8",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#87759f",
  dragon: "#946df7",
  dark: "#ac917f",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

// Add your code here
let pokemonData = [];

const createNewElement = function (data) {
  const { name: pokemonName, types } = data;
  const { front_default: pokemonImage } =
    data.sprites.other["official-artwork"];
  const pokemonTypes = types.map((item) => item.type.name);
  const card = document.createElement("div");
  const h2 = document.createElement("h2");
  const img = document.createElement("img");
  const typesDiv = document.createElement("div");

  h2.textContent = pokemonName;
  img.src = pokemonImage;
  img.alt = pokemonName;
  img.width = "240";
  img.height = "240";

  card.setAttribute("class", "pokemonCard");
  card.append(h2, img);

  pokemonTypes.map((item) => {
    const span = document.createElement("span");
    span.textContent = item;
    span.style.backgroundColor = pokemonColors[item];
    span.setAttribute("class", "pokemonType");
    typesDiv.append(span);
  });

  card.append(typesDiv);

  return card;
};

const displayPokemons = function (pokemons) {
  const pokeList = document.querySelector(".pokeList");
  pokeList.replaceChildren();

  if (pokemons.length === 0) {
    const noResults = document.createElement("p");
    noResults.textContent = "No Pokemon matched the search.";
    noResults.setAttribute("class", "errMessage");
    pokeList.append(noResults);
    return;
  }

  pokemons.forEach((pokemon) => {
    const elem = createNewElement(pokemon);
    pokeList.append(elem);
  });
};

const searchPokemons = function (searchQuery) {
  const query = searchQuery.trim().toLowerCase();

  if (query === "") {
    return pokemonData;
  }

  return pokemonData.filter((pokemon) => {
    const matchesName = pokemon.name.toLowerCase().includes(query);
    const matchesType = pokemon.types.some((item) =>
      item.type.name.toLowerCase().includes(query),
    );

    return matchesName || matchesType;
  });
};

const fetchDataAll = async function () {
  const url = "https://pokeapi.co/api/v2/pokemon?limit=25&offset=0";
  const pokeList = document.querySelector(".pokeList");

  try {
    const response = await fetch(url);
    const data = await response.json();
    const pokemonList = data.results;
    console.log(pokemonList);

    const promises = pokemonList.map((pokemon) =>
      fetch(pokemon.url)
        .then((res) => res.json())
        .catch((err) => console.error("An error occurred")),
    );
    pokemonData = await Promise.all(promises);
    console.log(pokemonData);

    pokemonData.forEach((pokemon) => {
      const elem = createNewElement(pokemon);
      pokeList.append(elem);
    });
  } catch (error) {
    console.error("Error fetching data from PokeAPI", error);

    const errElement = document.createElement("p");
    errElement.textContent = "Error fetching data from PokeAPI";
    errElement.setAttribute("class", "errMessage");
    pokeList.append(errElement);
  } finally {
    const loading = document.querySelector(".loadingContainer");
    loading.setAttribute("class", "display-none");
  }
};

const form = document.querySelector(".header form");
const input = document.querySelector("#search");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const results = searchPokemons(input.value);
  displayPokemons(results);
});

input.addEventListener("input", () => {
  if (input.value.trim() === "") {
    displayPokemons(pokemonData);
  }
});

fetchDataAll();
