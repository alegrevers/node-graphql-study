export class ReduzirEstoqueUseCase {
  constructor(repositório, notificador) {
    this.repositório = repositório;
    this.notificador = notificador;
  }

  async executar(produtoId, quantidade) {
    const produto = await this.repositório.obterPorId(produtoId);
    if (!produto) throw new Error('Produto não encontrado');

    produto.reduzirEstoque(quantidade);
    const produtoAtualizado = await this.repositório.atualizar(produtoId, { estoque: produto.estoque });

    // Notificar se estoque baixo
    if (produtoAtualizado.estoque < 10) {
      await this.notificador.notificarNovoEstoque(produtoId);
    }

    return produtoAtualizado;
  }
}