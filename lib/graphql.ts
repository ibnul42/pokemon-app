import { GraphQLClient } from 'graphql-request';

const endpoint = 'https://graphql-pokeapi.vercel.app/';

export const graphQLClient = new GraphQLClient(endpoint);