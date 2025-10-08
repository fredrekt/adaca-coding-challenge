import type { Character } from "./character";

export interface CharactersResponse {
  characters?: {
    results?: Character[];
  };
}

export interface CharactersQueryVariables {
  page?: number;
  filter?: {
    name?: string;
    gender?: string;
  };
}
