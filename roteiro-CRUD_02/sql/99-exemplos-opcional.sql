USE progweb2_mariadb;
-- OPCIONAL: cartas de exemplo (nomes e textos originais, inspirados no gênero).
INSERT INTO cartas (nome, tipo, custoMana, raridade, preco, forca, resistencia, descricao, dataCadastro) VALUES
('Dragão de Brasas', 'Criatura', '3RR', 'Rara', 24.90, 5, 4, 'Voar. Quando entra em jogo, causa 2 de dano a qualquer alvo.', '2026-01-01T10:00:00'),
('Raio Rubro', 'Mágica Instantânea', 'R', 'Comum', 2, NULL, NULL, 'Causa 3 de dano a uma criatura ou jogador.', '2026-01-01T10:01:00'),
('Guardião da Floresta', 'Criatura', '2G', 'Incomum', 5.5, 3, 3, 'Alcance. Ganha +1/+1 para cada Terreno verde que você controla.', '2026-01-01T10:02:00'),
('Cálice de Cristal', 'Artefato', '2', 'Incomum', 3.75, NULL, NULL, 'Toque: adicione um mana de qualquer cor.', '2026-01-01T10:03:00');
