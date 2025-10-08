import { from } from "@apollo/client";
import { HttpLink } from "@apollo/client/link/http";
import { onError } from "@apollo/client/link/error";
import type { GraphQLError } from "graphql";

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_GRAPHQL_ENDPOINT || "/graphql",
  credentials: "include",
});

const errorLink = onError((options) => {
  const { graphQLErrors, networkError } = options as {
    graphQLErrors?: readonly GraphQLError[];
    networkError?: Error | null;
  };
  if (graphQLErrors) {
    for (const error of graphQLErrors) {
      console.error("GraphQL Error:", error);
    }
  }
  if (networkError) {
    console.error("Network Error:", networkError);
  }
});

export const link = from([errorLink, httpLink]);

export default link;
