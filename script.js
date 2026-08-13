async function recompensarComPokemon() {
    const randomId = Math.floor(Math.random() * 151) + 1;
    
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
        const data = await response.json();
        
        const pokemonName = data.name;
        const pokemonImage = data.sprites.front_default;
        
        exibirRecompensa(pokemonName, pokemonImage);
        
    } catch (error) {
        console.error("Erro ao buscar o Pokémon:", error);
    }
}

function exibirRecompensa(nome, urlImagem) {
    const container = document.getElementById('pokemon-reward');

    const nomeFormatado = nome.charAt(0).toUpperCase() + nome.slice(1);

    container.innerHTML = `
        <p>Tarefa concluída! Você encontrou um ${nomeFormatado}</p>
        <img src="${urlImagem}" alt="Sprite do ${nomeFormatado}" width="120">
    `;
}

document.getElementById('btn-concluir').addEventListener('click', recompensarComPokemon);