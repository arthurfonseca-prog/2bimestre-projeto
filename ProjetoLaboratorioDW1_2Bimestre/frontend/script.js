const enderecoServidor = "localhost";
const porta = "3001";

// LISTAR TODOS OS EXPERIMENTOS

async function listarTodos() {

    try {

        const response = await fetch(
            `http://${enderecoServidor}:${porta}/api/experimentos`
        );

        const experimentos = await response.json();
        let html = "";

        experimentos.forEach(experimento => {

            html += `
                <div class="card-experimento">

                    <img
                        src="imagens/${experimento.imagem}"
                        alt="${experimento.nome_experimento}"
                    >

                    <h3>${experimento.nome_experimento}</h3>

                    <p>
                        <strong>Categoria:</strong>
                        ${experimento.nome_categoria}
                    </p>

                    <p>
                        <strong>Pesquisador:</strong>
                        ${experimento.pesquisador}
                    </p>

                    <p>
                        <strong>Tempo:</strong>
                        ${experimento.tempo} minutos
                    </p>

                </div>
            `;

        });

        document.getElementById("resultadoTodos").innerHTML = html;

    }

    catch (erro) {

        console.error(erro);

        document.getElementById("resultadoTodos").innerHTML =
            "Erro ao carregar experimentos.";

    }

}

// BUSCAR POR CATEGORIA

async function buscarCategoria() {

    const categoria = document
        .getElementById("inputCategoria")
        .value;

    try {

        const response = await fetch(
            `http://${enderecoServidor}:${porta}/api/experimentos/categoria/${categoria}`
        );

        const experimentos = await response.json();
        let html = "";

        experimentos.forEach(experimento => {

            html += `
                <div class="card-experimento">

                    <img
                        src="imagens/${experimento.imagem}"
                        alt="${experimento.nome_experimento}"
                    >

                    <h3>${experimento.nome_experimento}</h3>

                    <p>
                        <strong>Categoria:</strong>
                        ${experimento.nome_categoria}
                    </p>

                    <p>
                        <strong>Pesquisador:</strong>
                        ${experimento.pesquisador}
                    </p>

                    <p>
                        <strong>Tempo:</strong>
                        ${experimento.tempo} minutos
                    </p>

                </div>
            `;

        });

        document.getElementById("resultadoCategoria").innerHTML = html;

    }

    catch (erro) {

        console.error(erro);

        document.getElementById("resultadoCategoria").innerHTML =
            "Erro ao buscar categoria.";

    }

}

// BUSCAR POR PESQUISADOR

async function buscarPesquisador() {

    const pesquisador = document
        .getElementById("inputPesquisador")
        .value;

    try {

        const response = await fetch(
            `http://${enderecoServidor}:${porta}/api/experimentos/pesquisador/${pesquisador}`
        );

        const experimentos = await response.json();
        let html = "";

        experimentos.forEach(experimento => {

            html += `
                <div class="card-experimento">

                    <img
                        src="imagens/${experimento.imagem}"
                        alt="${experimento.nome_experimento}"
                    >

                    <h3>${experimento.nome_experimento}</h3>

                    <p>
                        <strong>Categoria:</strong>
                        ${experimento.nome_categoria}
                    </p>

                    <p>
                        <strong>Pesquisador:</strong>
                        ${experimento.pesquisador}
                    </p>

                    <p>
                        <strong>Tempo:</strong>
                        ${experimento.tempo} minutos
                    </p>

                </div>
            `;

        });

        document.getElementById("resultadoPesquisador").innerHTML = html;

    }

    catch (erro) {

        console.error(erro);

        document.getElementById("resultadoPesquisador").innerHTML =
            "Erro ao buscar pesquisador.";

    }

}

// BUSCAR POR TEMPO

async function buscarTempo() {

    const tempo = document
        .getElementById("inputTempo")
        .value;

    try {

        const response = await fetch(
            `http://${enderecoServidor}:${porta}/api/experimentos/tempo/${tempo}`
        );

        const experimentos = await response.json();
        let html = "";

        experimentos.forEach(experimento => {

            html += `
                <div class="card-experimento">

                    <img
                        src="imagens/${experimento.imagem}"
                        alt="${experimento.nome_experimento}"
                    >

                    <h3>${experimento.nome_experimento}</h3>

                    <p>
                        <strong>Categoria:</strong>
                        ${experimento.nome_categoria}
                    </p>

                    <p>
                        <strong>Pesquisador:</strong>
                        ${experimento.pesquisador}
                    </p>

                    <p>
                        <strong>Tempo:</strong>
                        ${experimento.tempo} minutos
                    </p>

                </div>
            `;

        });

        document.getElementById("resultadoTempo").innerHTML = html;

    }

    catch (erro) {

        console.error(erro);

        document.getElementById("resultadoTempo").innerHTML =
            "Erro ao buscar experimentos.";

    }

}
