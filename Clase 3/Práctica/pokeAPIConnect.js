
// Función asíncrona para obtener datos de la PokeAPI
async function getPokemonData() {
    try {
        // Hacemos la petición a la API
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
        const data = await response.json();
        
        // Obtenemos el elemento tabla donde mostraremos los datos
        const table = document.getElementById('pokemonTable');
        const tbody = table.getElementsByTagName('tbody')[0];
        
        // Iteramos sobre cada pokemon
        for (let pokemon of data.results) {
            // Obtenemos los detalles de cada pokemon
            const pokemonResponse = await fetch(pokemon.url);
            const pokemonData = await pokemonResponse.json();
            
            // Creamos una nueva fila
            const row = tbody.insertRow();
            
            // Insertamos las celdas con la información
            row.insertCell().textContent = pokemonData.id;
            row.insertCell().textContent = pokemonData.name;
            row.insertCell().textContent = pokemonData.height;
            row.insertCell().textContent = pokemonData.weight;
            
            // Agregamos la imagen
            const imgCell = row.insertCell();
            const img = document.createElement('img');
            img.src = pokemonData.sprites.front_default;
            img.alt = pokemon.name;
            imgCell.appendChild(img);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}



