import { gql } from "@apollo/client";

export const CHARACTER_BASIC = gql`
  fragment CharacterBasic on Character {
    id
    name
    gender
  }
`;
