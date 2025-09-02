import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

// const client = new ApolloClient({
//   link: new HttpLink({ uri: "/api/graphql" }),
//   cache: new InMemoryCache(),
// });


const client = new ApolloClient({
  link: new HttpLink({
    uri: "https://graphql-pokeapi.vercel.app/",
  }),
  cache: new InMemoryCache(),
});

export default client;
