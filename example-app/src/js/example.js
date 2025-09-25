import { Pokemon } from 'xerpacaptest';

window.getRandomPokemon = async () => {
    try {
        const result = await Pokemon.getRandomPokemon();
        displayPokemon(result);
    } catch (error) {
        console.error('Error getting random Pokemon:', error);
        alert('Error: ' + error.message);
    }
}

window.getPokemonById = async () => {
    const idInput = document.getElementById("pokemonIdInput");
    const id = parseInt(idInput.value);
    
    if (isNaN(id) || id < 1 || id > 1010) {
        alert('Por favor ingresa un ID válido entre 1 y 1010');
        return;
    }
    
    try {
        const result = await Pokemon.getPokemonById({ id: id });
        displayPokemon(result);
    } catch (error) {
        console.error('Error getting Pokemon by ID:', error);
        alert('Error: ' + error.message);
    }
}

function displayPokemon(pokemon) {
    const resultDiv = document.getElementById("pokemonResult");
    resultDiv.innerHTML = `
        <div style="text-align: center; padding: 20px; border: 2px solid #4CAF50; border-radius: 10px; margin: 10px 0;">
            <h3>${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h3>
            <p><strong>ID:</strong> ${pokemon.id}</p>
            <img src="${pokemon.imageUrl}" alt="${pokemon.name}" style="max-width: 200px; height: auto; margin: 10px 0;">
        </div>
    `;
}
