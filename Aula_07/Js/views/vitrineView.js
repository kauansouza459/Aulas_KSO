export function renderizarVitrine(produtos, containerId = 'vitrineContainer') {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (produtos.length === 0) {
    container.innerHTML = '<p class="text-muted text-center">Nenhum produto encontrado.</p>';
    return;
  }

  container.innerHTML = produtos.map(prod => `
    <div class="col-md-4 mb-4">
      <div class="card h-100 shadow-sm">
        <img src="${prod.image}" class="card-img-top p-3" alt="${prod.title}" style="height: 200px; object-fit: contain;">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title fs-6">${prod.title}</h5>
          <p class="card-text fw-bold text-success mt-auto">R$ ${prod.price.toFixed(2)}</p>
        </div>
      </div>
    </div>
  `).join('');
}