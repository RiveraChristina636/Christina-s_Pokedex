// create some javascript that will allow me to fetch data from an API to use later on my site

async function getAPIData(){
    // handle making an HTTP request to an API

    let API_URL = "https://pokeapi.co/api/v2/pokemon/pikachu";

    // use fetch to get the data from our API and save it as a variable
    // If we're making a GET request we can simply use fetch with our API_URL
    let response = await fetch(API_URL)

    let data = await response.json()

    console.log(data)

    return data
}

// create a javascript function to show our data in our HTML elements
async function showPokemonData(){

    // use javascript to find our element and add data from the pokemon api

    let pokemonDiv = document.getElementById("pokemon-example")


    let pokemon = await getAPIData()
    
    console.log("pokemon data - ", pokemon)


    pokemonDiv.innerHTML = `
        <h1>${pokemon.name}</h1>
        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name} image">
    `
}

// ... existing code ...

// Updated function to get Pokemon data by name or ID
async function getAPIData(pokemonName = "pikachu"){
    // handle making an HTTP request to an API
    let API_URL = `https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`;

    try {
        // use fetch to get the data from our API and save it as a variable
        let response = await fetch(API_URL)
        
        if (!response.ok) {
            throw new Error('Pokemon not found!')
        }

        let data = await response.json()
        console.log(data)
        return data
    } catch (error) {
        console.error('Error fetching Pokemon:', error)
        return null
    }
}

// Function to create a Pokemon card
function createPokemonCard(pokemon) {
    const types = pokemon.types.map(type => type.type.name).join(', ')
    const stats = pokemon.stats.map(stat => 
        `<div class="mb-2">
            <small class="text-muted">${stat.stat.name.toUpperCase()}</small>
            <div class="progress" style="height: 8px;">
                <div class="progress-bar" style="width: ${(stat.base_stat / 255) * 100}%"></div>
            </div>
        </div>`
    ).join('')

    return `
        <div class="col-md-4 col-lg-3 mb-4">
            <div class="card h-100 shadow-sm">
                <div class="card-header bg-primary text-white text-center">
                    <h5 class="card-title mb-0">${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h5>
                    <small>#${pokemon.id}</small>
                </div>
                <div class="card-body text-center">
                    <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" class="img-fluid mb-3" style="max-width: 120px;">
                    
                    <div class="mb-3">
                        <span class="badge bg-secondary me-1">Type: ${types}</span>
                        <span class="badge bg-info">Height: ${pokemon.height/10}m</span>
                        <span class="badge bg-warning">Weight: ${pokemon.weight/10}kg</span>
                    </div>
                    
                    <div class="stats-section">
                        <h6 class="text-muted">Base Stats</h6>
                        ${stats}
                    </div>
                </div>
                <div class="card-footer">
                    <small class="text-muted">Experience: ${pokemon.base_experience}</small>
                </div>
            </div>
        </div>
    `
}

// Function to search and display Pokemon
async function searchPokemon() {
    const searchInput = document.getElementById('pokemon-search')
    const pokemonName = searchInput.value.trim()
    
    if (!pokemonName) {
        alert('Please enter a Pokemon name or ID!')
        return
    }

    const pokemon = await getAPIData(pokemonName)
    
    if (pokemon) {
        displayPokemonCard(pokemon)
    } else {
        alert('Pokemon not found! Please try another name or ID.')
    }
}

// Function to display Pokemon card
function displayPokemonCard(pokemon) {
    const container = document.getElementById('pokemon-container')
    container.innerHTML = createPokemonCard(pokemon)
}

// Function to display multiple Pokemon cards
function displayMultiplePokemon(pokemonList) {
    const container = document.getElementById('pokemon-container')
    container.innerHTML = pokemonList.map(pokemon => createPokemonCard(pokemon)).join('')
}

// Add event listener for Enter key
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('pokemon-search')
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchPokemon()
        }
    })
})