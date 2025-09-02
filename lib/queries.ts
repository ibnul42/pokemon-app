import { gql } from '@apollo/client';

export const GET_POKEMONS = gql`
  query GetPokemons {
    pokemons(first: 50) {
      id
      number
      name
      image
      types
    }
  }
`;

export const GET_POKEMON = gql`
  query GetPokemon($id: String!) {
    pokemon(id: $id) {
      id
      number
      name
      image
      types
      weaknesses
      height {
        minimum
        maximum
      }
      weight {
        minimum
        maximum
      }
      classification
      resistant
      attacks {
        fast {
          name
          type
          damage
        }
        special {
          name
          type
          damage
        }
      }
      evolutions {
        id
        number
        name
        image
        types
      }
    }
  }
`;