import { buildSchema } from 'graphql';

export const schema = buildSchema(`
  type Produto {
    id: ID!
    nome: String!
    preco: Float!
    estoque: Int!
    categoria: String!
    criadoEm: String!
    estaEmPromocao: Boolean!
    desconto: Float!
    precoComDesconto: Float!
  }

  type ListaProdutos {
    produtos: [Produto!]!
    total: Int!
  }

  type DeletarResposta {
    sucesso: Boolean!
    mensagem: String!
  }

  type Query {
    produto(id: ID!): Produto
    produtos(categoria: String, emPromocao: Boolean): ListaProdutos!
  }

  type Mutation {
    criarProduto(
      nome: String!
      preco: Float!
      estoque: Int!
      categoria: String!
    ): Produto!

    atualizarProduto(
      id: ID!
      nome: String
      preco: Float
      estoque: Int
      categoria: String
    ): Produto!

    reduzirEstoque(
      produtoId: ID!
      quantidade: Int!
    ): Produto!

    deletarProduto(id: ID!): DeletarResposta!
  }
`);