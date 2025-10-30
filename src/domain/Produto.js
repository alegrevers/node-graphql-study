export class Produto {
  constructor(id, nome, preco, estoque, categoria) {
    // Validações de negócio (regras do core)
    if (!nome || nome.trim().length === 0) {
      throw new Error('Nome é obrigatório');
    }
    if (preco < 0) {
      throw new Error('Preço não pode ser negativo');
    }
    if (estoque < 0) {
      throw new Error('Estoque não pode ser negativo');
    }

    this.id = id;
    this.nome = nome;
    this.preco = preco;
    this.estoque = estoque;
    this.categoria = categoria;
    this.criadoEm = new Date();
  }

  // Método de negócio: reduzir estoque
  reduzirEstoque(quantidade) {
    if (quantidade > this.estoque) {
      throw new Error('Estoque insuficiente');
    }
    this.estoque -= quantidade;
  }

  // Regra: Produto em promoção se preço > 100
  estaEmPromocao() {
    return this.preco > 100;
  }

  // Calcular desconto (regra de negócio)
  calcularDesconto() {
    if (this.preco > 1000) return 0.15; // 15%
    if (this.preco > 500) return 0.10;  // 10%
    if (this.preco > 100) return 0.05;  // 5%
    return 0;
  }

  // Preço final com desconto
  precoComDesconto() {
    const desconto = this.calcularDesconto();
    return this.preco * (1 - desconto);
  }
}