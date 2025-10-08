import { gql } from "@apollo/client";

/**
 * This GraphQL query is for fetching characters from the Rick and Morty API.
 *
 * @see https://www.apollographql.com/blog/8-free-to-use-graphql-apis-for-your-projects-and-demos#rick-and-morty-api
 */

export const CHARACTERS_QUERY = gql`
  query Characters {
    characters {
      results {
        id
        name
        gender
      }
    }
  }
`;

export default CHARACTERS_QUERY;
