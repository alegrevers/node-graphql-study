import { test } from 'node:test';
import assert from 'node:assert';
import { Produto } from './Produto.js';

test('Produto - Criar com dados válidos', () => {
  const produto = new Produto('uuid-1', 'Notebook', 3000, 10, 'Eletrônicos');
  assert.strictEqual(produto.nome, 'Notebook');
  assert.strictEqual(produto.preco, 3000);
});

test('Produto - Erro ao criar com nome vazio', () => {
  assert.throws(
    () => new Produto('uuid-1', '', 3000, 10, 'Eletrônicos'),
    /Nome é obrigatório/
  );
});

test('Produto - Reduzir estoque', () => {
  const produto = new Produto('uuid-1', 'Mouse', 150, 50, 'Periféricos');
  produto.reduzirEstoque(10);
  assert.strictEqual(produto.estoque, 40);
});

test('Produto - Verificar promoção', () => {
  const promocao = new Produto('uuid-1', 'Caro', 150, 5, 'Cat');
  const naoPromocao = new Produto('uuid-2', 'Barato', 50, 5, 'Cat');
  
  assert.strictEqual(promocao.estaEmPromocao(), true);
  assert.strictEqual(naoPromocao.estaEmPromocao(), false);
});

test('Produto - Calcular desconto', () => {
  const caro = new Produto('uuid-1', 'Caro', 1500, 5, 'Cat');      // 15%
  const medio = new Produto('uuid-2', 'Médio', 700, 5, 'Cat');     // 10%
  const barato = new Produto('uuid-3', 'Barato', 150, 5, 'Cat');   // 5%
  const muiBarato = new Produto('uuid-4', 'MuiBarato', 50, 5, 'Cat'); // 0%

  assert.strictEqual(caro.calcularDesconto(), 0.15);
  assert.strictEqual(medio.calcularDesconto(), 0.10);
  assert.strictEqual(barato.calcularDesconto(), 0.05);
  assert.strictEqual(muiBarato.calcularDesconto(), 0);
});

test('Produto - Preço com desconto', () => {
  const produto = new Produto('uuid-1', 'Test', 200, 5, 'Cat');
  // Desconto de 5%, então: 200 * 0.95 = 190
  assert.strictEqual(produto.precoComDesconto(), 190);
});
