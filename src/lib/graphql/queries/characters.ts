import { gql } from "@apollo/client";
import { PAGINATION_INFO } from "../fragments";
import { CHARACTER_BASIC } from "../fragments/character";

/**
 * This GraphQL query is for fetching characters from the Rick and Morty API.
 *
 * @see https://www.apollographql.com/blog/8-free-to-use-graphql-apis-for-your-projects-and-demos#rick-and-morty-api
 */

export const CHARACTERS_QUERY = gql`
  query Characters {
    characters {
      results {
        ...CharacterBasic
      }
    }
  }
  ${CHARACTER_BASIC}
`;

export const CHARACTERS_PAGINATED_QUERY = gql`
  query CharactersPaginated($page: Int, $filter: FilterCharacter) {
    characters(page: $page, filter: $filter) {
      info {
        ...PaginationInfo
      }
      results {
        ...CharacterBasic
      }
    }
  }
  ${CHARACTER_BASIC}
  ${PAGINATION_INFO}
`;

export default CHARACTERS_QUERY;
