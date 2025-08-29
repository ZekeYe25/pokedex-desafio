document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const pokemonList = document.getElementById('pokemonList');
    const loadMoreButton = document.getElementById('loadMoreButton');

    async function searchPokemon(query) {
        query = query.trim().toLowerCase();

        if (!query) return;

        pokemonList.innerHTML = '';
        if (loadMoreButton) loadMoreButton.style.display = "none";

        let isNumber = !isNaN(query);

        try {
            let url;
            if (isNumber) {
                url = `https://pokeapi.co/api/v2/pokemon/${query}`;
            } else {
                url = `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(query)}`;
            }

            const response = await fetch(url);
            if (!response.ok) throw new Error('Pokémon não encontrado.');

            const pokeDetail = await response.json();
            const pokemon = convertPokeApiDetailToPokemon(pokeDetail);

            pokemonList.innerHTML = convertPokemonToLi(pokemon);
        } catch (error) {
            pokemonList.innerHTML = `<li class="pokemon"><span>${error.message}</span></li>`;
        }
    }

    searchButton.addEventListener('click', () => {
        const query = searchInput.value;
        searchPokemon(query);
    });

    searchInput.addEventListener('keyup', e => {
        if (e.key === 'Enter') {
            searchPokemon(searchInput.value);
        }
    });

    searchInput.addEventListener('input', () => {
        if (searchInput.value.trim() === '') {
            pokemonList.innerHTML = '';
            offset = 0;
            loadPokemonItens(offset, limit);
            if (loadMoreButton) loadMoreButton.style.display = "inline-block";
        }
    });
});