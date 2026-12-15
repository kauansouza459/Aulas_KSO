// Variable privada do módulo para armazenar o cache
let cacheProdutos = null;

export async function buscarProdutos() {
  // Se o cache já existir, retorna imediatamente
  if (cacheProdutos) {
    console.log("⚡ [CACHE] Dados recuperados da memória local.");
    return cacheProdutos;
  }

  console.log("🌐 [NETWORK] Buscando dados da API/Servidor...");
  
  try {
    const resposta = await fetch('https://fakestoreapi.com/products');
    if (!resposta.ok) throw new Error('Erro ao carregar os dados');
    
    const dados = await resposta.json();
    
    // Armazena no cache para chamadas futuras
    cacheProdutos = dados; 
    return cacheProdutos;
  } catch (erro) {
    console.error("Erro na requisição:", erro);
    return [];
  }
}

// Caso queiras forçar a atualização dos dados
export function limparCache() {
  cacheProdutos = null;
  console.log("🧹 [CACHE] Cache limpo.");
}