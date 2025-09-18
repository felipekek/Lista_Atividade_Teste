const { Produto, Mercadinho } = require("./mercadinho");

let mercado;

beforeEach(() => {
  mercado = new Mercadinho();
});
 
// 1. Cadastro de produto válido
test("1-Cadastro de produto válido", () => {
  // Cenário
  const produto = new Produto(1, "Arroz", 10, 5);

  // Execução
  const resultado = mercado.adicionarProduto(produto);

  // Verificação
  expect(resultado).toBe(true);
  expect(mercado.listarProdutos()).toContain(produto);
});

// 2. Cadastro de produto duplicado
test("2-Cadastro de produto duplicado", () => {
  const produto = new Produto(1, "Arroz", 10, 5);
  mercado.adicionarProduto(produto);

  const duplicado = new Produto(1, "Feijão", 8, 2);
  const resultado = mercado.adicionarProduto(duplicado);

  expect(resultado).toBe(false);
  expect(mercado.listarProdutos().length).toBe(1);
});

// 3. Busca de produto existente
test("3-Busca de produto existente", () => {
  const produto = new Produto(2, "Feijão", 8, 3);
  mercado.adicionarProduto(produto);

  const encontrado = mercado.buscarProduto(2);

  expect(encontrado).not.toBeNull();
  expect(encontrado.nome).toBe("Feijão");
  expect(encontrado.preco).toBe(8);
  expect(encontrado.quantidade).toBe(3);
});

// 4. Busca de produto inexistente
test("4-Busca de produto inexistente", () => {
  const resultado = mercado.buscarProduto(99);
  expect(resultado).toBeNull();
});

// 5. Atualização de nome do produto
test("5-Atualização de nome do produto", () => {
  const produto = new Produto(3, "Macarrão", 6, 4);
  mercado.adicionarProduto(produto);

  const resultado = mercado.atualizarProduto(3, { nome: "Macarrão Integral" });

  expect(resultado).toBe(true);
  const atualizado = mercado.buscarProduto(3);
  expect(atualizado.nome).toBe("Macarrão Integral");
  expect(atualizado.preco).toBe(6);
  expect(atualizado.quantidade).toBe(4);
});

// 6. Atualização de preço do produto
test("6-Atualização de preço do produto", () => {
  const produto = new Produto(4, "Óleo", 7, 2);
  mercado.adicionarProduto(produto);

  const resultado = mercado.atualizarProduto(4, { preco: 9 });

  expect(resultado).toBe(true);
  expect(mercado.buscarProduto(4).preco).toBe(9);
});

// 7. Atualização de produto inexistente
test("7-Atualização de produto inexistente", () => {
  const resultado = mercado.atualizarProduto(99, { nome: "Nada" });
  expect(resultado).toBe(false);
});

// 8. Remoção de produto existente
test("8-Remoção de produto existente", () => {
  const produto = new Produto(5, "Sal", 3, 10);
  mercado.adicionarProduto(produto);

  const resultado = mercado.removerProduto(5);

  expect(resultado).toBe(true);
  expect(mercado.buscarProduto(5)).toBeNull();
});

// 9. Tentativa de remoção de produto inexistente
test("9-Tentativa de remoção de produto inexistente", () => {
  const resultado = mercado.removerProduto(99999);
  expect(resultado).toBe(false);
});

// 10. Listagem de produtos
test("10-Listagem de produtos", () => {
  mercado.adicionarProduto(new Produto(6, "Leite", 5, 2));
  mercado.adicionarProduto(new Produto(7, "Café", 12, 1));

  const lista = mercado.listarProdutos();

  expect(lista.length).toBe(2);
  expect(lista.map(p => p.nome)).toEqual(expect.arrayContaining(["Leite", "Café"]));
});

// 11. Limpeza da lista
test("11-Limpeza da lista", () => {
  mercado.adicionarProduto(new Produto(8, "Açúcar", 4, 5));
  mercado.limpar();

  expect(mercado.listarProdutos().length).toBe(0);
});

// 12. Controle de estoque (quantidade)
test("12-Controle de estoque (quantidade)", () => {
  const produto = new Produto(9, "Farinha", 5, 20);
  mercado.adicionarProduto(produto);

  mercado.atualizarProduto(9, { quantidade: 15 });

  expect(mercado.buscarProduto(9).quantidade).toBe(15);
});
