import { Produto } from "../domain/Produto.js";

export class CriarProdutoUseCase {
  constructor(repositório, notificador) {
    this.repositório = repositório; // Injeção de Dependência
    this.notificador = notificador;
  }

  async executar(dados) {
    console.log('🔍 Dados recebidos:', dados);
    const produto = new Produto(
      null,
      dados.nome,
      dados.preco,
      dados.estoque,
      dados.categoria
    );

    const produtoCriado = await this.repositório.criar(produto);

    // Notificar se em promoção
    if (produtoCriado.estaEmPromocao()) {
      await this.notificador.notificarPromoção(produtoCriado.id);
    }

    return produtoCriado;
  }
}