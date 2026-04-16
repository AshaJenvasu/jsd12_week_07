const pokemonContainer = document.getElementById("pokemon-container");

const fetchButton = document.getElementById("findPokemon");

fetchButton.addEventListener("click", () => {
  const inputPokemon = document.getElementById("pokemonInput").value;

  fetch(`https://pokeapi.co/api/v2/pokemon/${inputPokemon}`)
    .then((response) => response.json())
    .then((data) => {
      pokemonContainer.innerHTML = "";
      const pokemonDiv = document.createElement("div");
      pokemonDiv.classList.add("pokemon-card");
      const pokemonName = document.createElement("h3");
      pokemonName.textContent = data.name;

      const pokemonImage = document.createElement("img");
      pokemonImage.src = data.sprites.front_default;

      const pokemonAbility = document.createElement("p");
      pokemonAbility.textContent = data.abilities[0].ability.name;

      pokemonDiv.appendChild(pokemonName);
      pokemonDiv.appendChild(pokemonImage);
      pokemonDiv.appendChild(pokemonAbility);

      pokemonContainer.appendChild(pokemonDiv);
    })
    .catch((error) => {
      console.log("Error:", error);
    });
});

const resetButton = document.getElementById("resetPokemon");
resetButton.addEventListener("click", () => {
  pokemonContainer.innerHTML = "";
});
