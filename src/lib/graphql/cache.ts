import { InMemoryCache, type InMemoryCacheConfig } from "@apollo/client";

const cacheConfig: InMemoryCacheConfig = {
  typePolicies: {
    Query: {
      fields: {},
    },
  },
};

export const cache = new InMemoryCache(cacheConfig);

export default cache;
