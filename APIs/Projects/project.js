/* GraphQL Schema Query Sample */
const query = `
  query GetRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      name
      description
    }
  }
`;