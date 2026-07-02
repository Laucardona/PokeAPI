export interface PokemonResponse {

  count: number;

  next: string;

  previous: string | null;

  results: PokemonResult[];

}

export interface PokemonResult {

  name: string;

  url: string;

}

export interface Pokemon {

  id: number;

  name: string;

  height: number;

  weight: number;

  base_experience: number;

  sprites: Sprites;

  abilities: Ability[];

  types: PokemonType[];

}

export interface Sprites {

  front_default: string;

}

export interface Ability {

  ability: AbilityInfo;

}

export interface AbilityInfo {

  name: string;

}

export interface PokemonType {

  type: TypeInfo;

}

export interface TypeInfo {

  name: string;

}