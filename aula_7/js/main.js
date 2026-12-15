import { buscarProdutos } from './services/vitrineService.js';
import { renderizarVitrine } from './views/vitrineView.js';

async function inicializarApp() {
  // Vitrine iniciada vazia (sem buscar produtos na API)
  renderizarVitrine([]);

  // Botão para testar o cache sem dar F5
  const btn = document.getElementById('btnRecarregar');
  if (btn) {
    btn.addEventListener('click', async () => {
      // 2ª Chamada (e subsequentes) -> Vai buscar ao CACHE em memória!
      const produtosCache = await buscarProdutos();
      renderizarVitrine(produtosCache);
    });
  }
}

document.addEventListener('DOMContentLoaded', inicializarApp);