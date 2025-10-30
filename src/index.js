import express from 'express';
import { ApolloServer } from 'apollo-server-express';
import { setupPostgreSQL, setupMongoDB } from './db/index.js';
import { Container } from './container/Container.js';
import { RepositórioProdutoPostgreSQL } from './adapters/RepositórioProdutoPostgreSQL.js';
import { RepositórioProdutoMongoDB } from './adapters/RepositórioProdutoMongoDB.js';
import { NotificadorProdutoConsole } from './adapters/NotificadorProdutoConsole.js';
import { CriarProdutoUseCase } from './usecases/CriarProdutoUseCase.js';
import { ObterProdutoUseCase } from './usecases/ObterProdutoUseCase.js';
import { ListarProdutosUseCase } from './usecases/ListarProdutosUseCase.js';
import { ReduzirEstoqueUseCase } from './usecases/ReduzirEstoqueUseCase.js';
import { AtualizarProdutoUseCase } from './usecases/AtualizarProdutoUseCase.js';
import { DeletarProdutoUseCase } from './usecases/DeletarProdutoUseCase.js';
import { schema, criarResolvers } from './graphql/index.js';

async function iniciar() {
  // Conectar aos bancos
  const poolPG = await setupPostgreSQL();
  const dbMongo = await setupMongoDB();

  // Configurar container (IoC - Inversão de Controle)
  const container = new Container();

  // Registrar adaptadores
  container.registrar('repoPG', () => new RepositórioProdutoPostgreSQL(poolPG));
  container.registrar('repoMongo', () => new RepositórioProdutoMongoDB(dbMongo));
  container.registrar('notificador', () => new NotificadorProdutoConsole());

  // Registrar use cases
  container.registrar('criarProdutoUseCase',
    (c) => new CriarProdutoUseCase(c.obter('repoPG'), c.obter('notificador')));
  container.registrar('obterProdutoUseCase',
    (c) => new ObterProdutoUseCase(c.obter('repoPG')));
  container.registrar('listarProdutosUseCase',
    (c) => new ListarProdutosUseCase(c.obter('repoPG')));
  container.registrar('reduzirEstoqueUseCase',
    (c) => new ReduzirEstoqueUseCase(c.obter('repoPG'), c.obter('notificador')));
  container.registrar('atualizarProdutoUseCase',
    (c) => new AtualizarProdutoUseCase(c.obter('repoPG')));
  container.registrar('deletarProdutoUseCase',
    (c) => new DeletarProdutoUseCase(c.obter('repoPG')));

  // Criar servidor Apollo
  const app = express();

  const server = new ApolloServer({
    typeDefs: schema,
    resolvers: criarResolvers(container),
    formatError: (error) => {
      console.error('GraphQL Error:', error);
      return {
        message: error.message,
        code: error.extensions?.code
      };
    }
  });

  await server.start();
  server.applyMiddleware({ app });

  // Rota de health check
  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // Iniciar servidor
  const PORT = 4000;
  app.listen(PORT, () => {
    console.log(`🚀 Servidor GraphQL rodando em http://localhost:${PORT}/graphql`);
  });

  // Graceful shutdown
  process.on('SIGTERM', () => {
    console.log('Encerrando servidor...');
    process.exit(0);
  });
}

iniciar().catch(console.error);
