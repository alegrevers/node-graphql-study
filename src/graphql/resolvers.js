export function criarResolvers(container) {
  return {
    Query: {
      produto: async (_, { id }) => {
        console.log('📥 Query produto:', id);
        const useCase = container.obter('obterProdutoUseCase');
        return await useCase.executar(id);
      },

      produtos: async (_, { categoria, emPromocao }) => {
        console.log('📥 Query produtos:', { categoria, emPromocao });
        const useCase = container.obter('listarProdutosUseCase');
        const produtos = await useCase.executar({
          categoria,
          emPromocao
        });
        return {
          produtos,
          total: produtos.length
        };
      }
    },

    Mutation: {
      criarProduto: async (_, { nome, preco, estoque, categoria }) => {
        console.log('📥 Mutation criarProduto:', { nome, preco, estoque, categoria });
        const useCase = container.obter('criarProdutoUseCase');
        return await useCase.executar({ nome, preco, estoque, categoria });
      },

      atualizarProduto: async (_, { id, nome, preco, estoque, categoria }) => {
        console.log('📥 Mutation atualizarProduto:', { id, nome, preco, estoque, categoria });
        const useCase = container.obter('atualizarProdutoUseCase');
        const dados = { nome, preco, estoque, categoria };
        Object.keys(dados).forEach(k => dados[k] === undefined && delete dados[k]);
        return await useCase.executar(id, dados);
      },

      reduzirEstoque: async (_, { produtoId, quantidade }) => {
        console.log('📥 Mutation reduzirEstoque:', { produtoId, quantidade });
        const useCase = container.obter('reduzirEstoqueUseCase');
        return await useCase.executar(produtoId, quantidade);
      },

      deletarProduto: async (_, { id }) => {
        console.log('📥 Mutation deletarProduto:', id);
        const useCase = container.obter('deletarProdutoUseCase');
        await useCase.executar(id);
        return {
          sucesso: true,
          mensagem: 'Produto deletado com sucesso'
        };
      }
    },

    Produto: {
      estaEmPromocao: (produto) => produto.estaEmPromocao(),
      desconto: (produto) => produto.calcularDesconto(),
      precoComDesconto: (produto) => produto.precoComDesconto()
    }
  };
}