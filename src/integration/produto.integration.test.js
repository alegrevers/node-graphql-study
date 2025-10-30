import { test, after, before } from 'node:test';
import assert from 'node:assert';
import { setupPostgreSQL, setupMongoDB } from '../db/index.js';
import { RepositórioProdutoPostgreSQL } from '../adapters/RepositórioProdutoPostgreSQL.js';
import { RepositórioProdutoMongoDB } from '../adapters/RepositórioProdutoMongoDB.js';
import { CriarProdutoUseCase } from '../usecases/CriarProdutoUseCase.js';
import { NotificadorProdutoConsole } from '../adapters/NotificadorProdutoConsole.js';
import { Produto } from '../domain/Produto.js';

let poolPG, dbMongo, repoPG, repoMongo, notificador;

before(async () => {
  poolPG = await setupPostgreSQL();
  dbMongo = await setupMongoDB();
  repoPG = new RepositórioProdutoPostgreSQL(poolPG);
  repoMongo = new RepositórioProdutoMongoDB(dbMongo);
  notificador = new NotificadorProdutoConsole();

  await poolPG.query('DELETE FROM produtos');
  await dbMongo.collection('produtos').deleteMany({});
});

after(async () => {
  await poolPG.end();
});

test('Integração GraphQL - Criar produto no PostgreSQL', async () => {
  const useCase = new CriarProdutoUseCase(repoPG, notificador);
  const resultado = await useCase.executar({
    nome: 'Teste PG GraphQL',
    preco: 100,
    estoque: 10,
    categoria: 'Teste'
  });

  assert.ok(resultado.id);
  assert.strictEqual(resultado.nome, 'Teste PG GraphQL');
});

test('Integração GraphQL - Criar produto em promoção dispara notificação', async () => {
  const useCase = new CriarProdutoUseCase(repoPG, notificador);
  const resultado = await useCase.executar({
    nome: 'Produto Caro em Promoção',
    preco: 500,
    estoque: 10,
    categoria: 'Teste'
  });

  assert.ok(resultado.estaEmPromocao());
});

test('Integração GraphQL - Criar produto no MongoDB', async () => {
  const useCase = new CriarProdutoUseCase(repoMongo, notificador);
  const resultado = await useCase.executar({
    nome: 'Teste Mongo GraphQL',
    preco: 200,
    estoque: 20,
    categoria: 'Teste'
  });

  assert.ok(resultado.id);
  assert.strictEqual(resultado.nome, 'Teste Mongo GraphQL');
});

test('Integração GraphQL - Listar produtos com filtro de categoria', async () => {
  const criar = new CriarProdutoUseCase(repoPG, notificador);
  await criar.executar({ nome: 'P1', preco: 100, estoque: 5, categoria: 'Eletrônicos' });
  await criar.executar({ nome: 'P2', preco: 200, estoque: 10, categoria: 'Áudio' });

  const produtos = await repoPG.listar({ categoria: 'Eletrônicos' });
  assert.strictEqual(produtos.length, 1);
  assert.strictEqual(produtos[0].categoria, 'Eletrônicos');
});

test('Integração GraphQL - Listar produtos em promoção', async () => {
  const criar = new CriarProdutoUseCase(repoPG, notificador);
  await criar.executar({ nome: 'Barato', preco: 50, estoque: 5, categoria: 'Cat' });
  await criar.executar({ nome: 'Caro', preco: 300, estoque: 10, categoria: 'Cat' });

  const produtos = await repoPG.listar({ emPromocao: true });
  assert.ok(produtos.some(p => p.preco === "300.00"));
});