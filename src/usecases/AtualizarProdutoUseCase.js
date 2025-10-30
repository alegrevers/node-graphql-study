
export class AtualizarProdutoUseCase {
  constructor(repositório) {
    this.repositório = repositório;
  }

  async executar(id, dados) {
    const produtoExistente = await this.repositório.obterPorId(id);
    if (!produtoExistente) throw new Error('Produto não encontrado');

    // Validar dados
    if (dados.nome !== undefined && dados.nome.trim().length === 0) {
      throw new Error('Nome não pode ser vazio');
    }
    if (dados.preco !== undefined && dados.preco < 0) {
      throw new Error('Preço não pode ser negativo');
    }

    return await this.repositório.atualizar(id, dados);
  }
}