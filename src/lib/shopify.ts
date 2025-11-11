import { GraphQLClient, gql } from "graphql-request";

const domain = process.env.SHOPIFY_STORE_DOMAIN!;
const token = process.env.SHOPIFY_STOREFRONT_TOKEN!;

export const shopify = new GraphQLClient(
  `https://${domain}/api/2025-01/graphql.json`,
  {
    headers: {
      "X-Shopify-Storefront-Access-Token": token,
      "Content-Type": "application/json",
    },
  }
);

// Example: get first 10 products
export async function getProducts() {
  const query = gql`
    {
      products(first: 10) {
        edges {
          node {
            id
            title
            handle
            images(first: 1) {
              edges {
                node {
                  src
                }
              }
            }
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
          }
        }
      }
    }
  `;

  const data = await shopify.request(query);
  return data.products.edges.map((edge: any) => edge.node);
}

// Example: create a checkout session
export async function createCheckout(variantId: string, quantity = 1) {
  const mutation = gql`
    mutation checkoutCreate($input: CheckoutCreateInput!) {
      checkoutCreate(input: $input) {
        checkout {
          id
          webUrl
        }
      }
    }
  `;
  const variables = {
    input: {
      lineItems: [{ variantId, quantity }],
    },
  };

  const data = await shopify.request(mutation, variables);
  return data.checkoutCreate.checkout.webUrl;
}
