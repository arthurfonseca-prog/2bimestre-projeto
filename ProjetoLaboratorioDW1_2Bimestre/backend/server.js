const express = require('express');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;


// CONEXÃO COM O BANCO
const pool = new Pool({

    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD

});

// MIDDLEWARE
app.use(express.json());

app.use((req, res, next) => {

    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET');
    res.header('Access-Control-Allow-Headers', 'Content-Type');

    next();

});

// LISTAR TODOS OS EXPERIMENTOS
app.get('/api/experimentos', async (req, res) => {

    try {

        const resultado = await pool.query(`

            SELECT E.id_experimento, E.nome_experimento, E.pesquisador, E.tempo, E.imagem, C.nome_categoria
            FROM EXPERIMENTO E
            INNER JOIN CATEGORIA C
            ON E.id_categoria = C.id_categoria
            ORDER BY E.nome_experimento

        `);

        res.json(resultado.rows);

    }

    catch (erro) {

        console.error(erro);
        res.status(500).json({

            erro: 'Erro ao buscar experimentos.'

        });

    }

});

// BUSCAR POR CATEGORIA
app.get('/api/experimentos/categoria/:categoria', async (req, res) => {

    try {

        const categoria = req.params.categoria;

        const resultado = await pool.query(`
            SELECT E.id_experimento, E.nome_experimento, E.pesquisador, E.tempo, E.imagem, C.nome_categoria
            FROM EXPERIMENTO E
            INNER JOIN CATEGORIA C
                ON E.id_categoria = C.id_categoria
            WHERE C.nome_categoria ILIKE $1
            ORDER BY E.nome_experimento
        `, [`%${categoria}%`]);

        res.json(resultado.rows);

    }

    catch (erro) {

        console.error(erro);
        res.status(500).json({

            erro: 'Erro ao buscar categoria.'

        });

    }

});

// BUSCAR POR PESQUISADOR
app.get('/api/experimentos/pesquisador/:pesquisador', async (req, res) => {

    try {

        const pesquisador = req.params.pesquisador;

        const resultado = await pool.query(`
            SELECT E.id_experimento, E.nome_experimento, E.pesquisador, E.tempo, E.imagem, C.nome_categoria
            FROM EXPERIMENTO E
            INNER JOIN CATEGORIA C
                ON E.id_categoria = C.id_categoria
            WHERE E.pesquisador ILIKE $1
            ORDER BY E.nome_experimento
        `, [`%${pesquisador}%`]);

        res.json(resultado.rows);

    }

    catch (erro) {

        console.error(erro);
        res.status(500).json({

            erro: 'Erro ao buscar pesquisador.'

        });

    }

});


// BUSCAR POR TEMPO
app.get('/api/experimentos/tempo/:tempo', async (req, res) => {

    try {

        const tempo = req.params.tempo;

        const resultado = await pool.query(`
            SELECT E.id_experimento, E.nome_experimento, E.pesquisador, E.tempo, E.imagem, C.nome_categoria
            FROM EXPERIMENTO E
            INNER JOIN CATEGORIA C
                ON E.id_categoria = C.id_categoria
            WHERE E.tempo <= $1
            ORDER BY E.tempo
        `, [tempo]);

        res.json(resultado.rows);

    }

    catch (erro) {

        console.error(erro);
        res.status(500).json({
            erro: 'Erro ao buscar experimentos.'
        });

    }

});

// INICIAR SERVIDOR
app.listen(port, '0.0.0.0', () => {

    console.log('====================================');
    console.log(`Servidor rodando na porta ${port}`);
    console.log('====================================');

    console.log(`GET http://localhost:${port}/api/experimentos`);
    console.log(`GET http://localhost:${port}/api/experimentos/categoria/Química`);
    console.log(`GET http://localhost:${port}/api/experimentos/pesquisador/João`);
    console.log(`GET http://localhost:${port}/api/experimentos/tempo/30`);

    console.log('====================================');

});