import { ApolloClient } from "@apollo/client";
import { cache } from "./cache";
import { link } from "./link";

export const apolloClient = new ApolloClient({
  link,
  cache,
});

export default apolloClient;
