async function getPokemonData(pokemonId) {
  try {
    const pokemonResponse = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonId}`
    );

    if (!pokemonResponse.ok) {
      throw new Error("Failed to fetch Pokemon information");
    }

    const pokemonData = await pokemonResponse.json();

    const name = pokemonData.name;
    const height = pokemonData.height;
    const weight = pokemonData.weight;
    const types = pokemonData.types.map((type) => type.type.name);

    const speciesResponse = await fetch(pokemonData.species.url);

    if (!speciesResponse.ok) {
      throw new Error("Failed to fetch Pokemon species information");
    }

    const speciesData = await speciesResponse.json();

    const flavorTextEntry = speciesData.flavor_text_entries.filter(
      (entry) => entry.language.name === "en"
    );

    let flavorText = "No flavor text available";

    for (const entry of flavorTextEntry) {
      const cleaned = entry.flavor_text
        .replace(/\f/g, " ")
        .replace(/\n/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      if (cleaned.includes(" ")) {
        flavorText = cleaned;
        break;
      }
    }

    const habitat = speciesData.habitat ? speciesData.habitat.name : "Unknown";

    const isLegendary = speciesData.is_legendary;

    return {
      name,
      height,
      weight,
      types,
      flavorText,
      habitat,
      isLegendary,
    };
  } catch (error) {
    console.error("Error finding Pokemon data:", error.message);
  }
}

async function assignmentTask() {
  const randomId = Math.floor(Math.random() * 151) + 1;
  const pokemon = await getPokemonData(randomId);
  console.log(pokemon);
}
assignmentTask();
