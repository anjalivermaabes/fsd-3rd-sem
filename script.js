
function searchPokemon() {
    const name = document.getElementById("pokemonName").value.trim().toLowerCase();
    const result = document.getElementById("result");

    if (name === "") {
        result.innerHTML = "Please enter a Pokemon name or ID!";
        return;
    }

    result.innerHTML = "Loading...";

    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Pokemon not found");
            }
            return response.json();
        })
        .then(data => {
            result.innerHTML = `
                <h2>${data.name.toUpperCase()}</h2>
                <img src="${data.sprites.front_default}" alt="${data.name}">
                <p><b>ID:</b> ${data.id}</p>
                <p><b>Type:</b> ${data.types.map(t => t.type.name).join(", ")}</p>
            `;
        })
        .catch(error => {
            result.innerHTML = "Pokemon not found! Please try again.";
        });
}
