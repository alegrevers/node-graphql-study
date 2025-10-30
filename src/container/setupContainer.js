container.registrar('criarProdutoUseCase', (c) => {
  const repo = c.obter('repoPG');
  const notificador = c.obter('notificador');  // ✅ ADICIONE ISSO
  return new CriarProdutoUseCase(repo, notificador);
});