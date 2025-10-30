export class NotificadorProduto {
  async notificarNovoEstoque(produtoId) {
    throw new Error('Implementar em subclasse');
  }
  async notificarPromoção(produtoId) {
    throw new Error('Implementar em subclasse');
  }
}