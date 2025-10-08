import type { Character } from "./character";

export interface PaginationInfo {
  count: number;
  pages: number;
  next: number | null;
  prev: number | null;
}

export interface CharactersResponse {
  characters?: {
    info?: PaginationInfo;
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
