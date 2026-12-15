USE progweb2_mariadb;
-- Coleção de cartas. DECIMAL(10,2) guarda o preço com exatamente duas casas.
-- Forca/resistencia só existem em criaturas (NULL nos demais tipos).
CREATE TABLE IF NOT EXISTS cartas (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nome VARCHAR(120) NOT NULL,
  tipo VARCHAR(40) NOT NULL,
  custoMana VARCHAR(30) NOT NULL DEFAULT '',
  raridade VARCHAR(20) NOT NULL,
  preco DECIMAL(10,2) NOT NULL,
  forca TINYINT UNSIGNED NULL,
  resistencia TINYINT UNSIGNED NULL,
  descricao TEXT NOT NULL,
  dataCadastro VARCHAR(40) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT ck_cartas_raridade CHECK (raridade IN ('Comum','Incomum','Rara','Mítica'))
) ENGINE=InnoDB;
