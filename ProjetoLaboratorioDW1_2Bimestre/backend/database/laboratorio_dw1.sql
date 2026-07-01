DROP TABLE IF EXISTS EXPERIMENTO, CATEGORIA;

CREATE TABLE CATEGORIA(

    id_categoria SERIAL PRIMARY KEY,
    nome_categoria VARCHAR(50) NOT NULL

);

CREATE TABLE EXPERIMENTO(
    id_experimento SERIAL PRIMARY KEY,
    nome_experimento VARCHAR(100) NOT NULL,
    pesquisador VARCHAR(100) NOT NULL,
    tempo INT NOT NULL,
    imagem VARCHAR(100) NOT NULL,
    id_categoria INT,
    FOREIGN KEY(id_categoria) REFERENCES CATEGORIA(id_categoria)
);


INSERT INTO CATEGORIA(nome_categoria) VALUES
('Química'),
('Biologia'),
('Microbiologia'),
('Genética'),
('Bioquímica'),
('Física'),
('Farmacologia'),
('Imunologia'),
('Parasitologia'),
('Hematologia');

INSERT INTO EXPERIMENTO (nome_experimento, pesquisador, tempo, imagem, id_categoria) VALUES
('Análise de pH',             'João Silva',      20, 'ph.jpg',            1),
('Cultivo de Bactérias',      'Maria Souza',     45, 'bacteria.jpg',      3),
('Extração de DNA',           'Carlos Lima',     60, 'dna.jpg',           4),
('Teste de Proteínas',        'Ana Costa',       35, 'proteina.jpg',      5),
('Análise de Sangue',         'Pedro Alves',     25, 'sangue.jpg',        10),
('Microscopia Celular',       'Julia Martins',   30, 'celulas.jpg',       2),
('Teste de Anticorpos',       'Lucas Ferreira',  40, 'anticorpos.jpg',    8),
('Cultura de Parasitas',      'Fernanda Rocha',  50, 'parasitas.jpg',     9),
('Espectroscopia',            'Bruno Santos',    55, 'espectro.jpg',      6),
('Síntese de Medicamentos',   'Patricia Gomes',  70, 'medicamentos.jpg',  7);