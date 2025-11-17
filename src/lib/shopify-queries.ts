import { gql } from "graphql-request";

// -----------------------------------------------------------------------------
// GRAPHQL QUERIES (STOREFRONT ONLY)
// -----------------------------------------------------------------------------

export const PRODUCT_BY_TAG_QUERY = gql`
    query ProductsByTagStorefront($tag: String!, $limit: Int!) {
        products(first: $limit, query: $tag) {
            edges {
                node {
                    id
                    title
                    handle
                    description
                    tags
                    featuredImage {
                        url
                        altText
                    }
                    images(first: 50) {
                        nodes {
                            url
                            altText
                        }
                    }
                    options {
                        name
                        optionValues {
                            id
                            name
                            swatch {
                                color
                                image {
                                    previewImage {
                                        url
                                        altText
                                    }
                                    alt
                                }
                            }
                        }
                    }
                    variants(first: 50) {
                        nodes {
                            id
                            title
                            availableForSale
                            quantityAvailable
                            price {
                                amount
                                currencyCode
                            }
                            image {
                                url
                                altText
                            }
                            selectedOptions {
                                name
                                value
                            }
                        }
                    }
                }
            }
        }
    }
`;

export const PRODUCT_BY_HANDLE_QUERY = gql`
    query ProductFullStorefront($handle: String!) {
        product(handle: $handle) {
            id
            title
            handle
            description
            tags
            featuredImage {
                url
                altText
            }
            images(first: 50) {
                nodes {
                    url
                    altText
                }
            }
            options {
                name
                optionValues {
                    id
                    name
                    swatch {
                        color
                        image {
                            previewImage {
                                url
                                altText
                            }
                            alt
                        }
                    }
                }
            }
            variants(first: 100) {
                nodes {
                    id
                    title
                    sku
                    availableForSale
                    quantityAvailable
                    price {
                        amount
                        currencyCode
                    }
                    image {
                        url
                        altText
                    }
                    selectedOptions {
                        name
                        value
                    }
                }
            }
        }
    }
`;

export const PRODUCT_BY_LIMIT_QUERY = gql`
    query ProductsByLimitStorefront($limit: Int!, $cursor: String) {
        products(first: $limit, after: $cursor) {
            pageInfo {
                hasNextPage
                endCursor
            }
            nodes {
                id
                title
                handle
                description
                featuredImage {
                    url
                    altText
                }
                images(first: 50) {
                    nodes {
                        url
                        altText
                    }
                }
                options {
                    name
                    optionValues {
                        id
                        name
                        swatch {
                            color
                            image {
                                previewImage {
                                    url
                                    altText
                                }
                                alt
                            }
                        }
                    }
                }
                variants(first: 100) {
                    nodes {
                        id
                        title
                        availableForSale
                        quantityAvailable
                        price {
                            amount
                            currencyCode
                        }
                        image {
                            url
                            altText
                        }
                        selectedOptions {
                            name
                            value
                        }
                    }
                }
                metafield(namespace: "custom", key: "swatches") {
                    references(first: 100) {
                        nodes {
                            __typename
                            ... on Metaobject {
                                id
                                type
                                fields {
                                    key
                                    value
                                    reference {
                                        __typename
                                        ... on MediaImage {
                                            image {
                                                url
                                                altText
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
`;

