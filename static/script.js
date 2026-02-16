document.addEventListener("DOMContentLoaded", () => {
    // 1. Ativa os Cálculos Automáticos assim que a página carrega
    ativarCalculosAutomaticos();
});

/* =======================================================
   FUNCIONALIDADE 1: CÁLCULOS AUTOMÁTICOS (1/2 e 1/5)
   ======================================================= */
function ativarCalculosAutomaticos() {
    // Pega todos os inputs que estão dentro das caixas de atributo
    const inputsAtributos = document.querySelectorAll('.atributo-box input');

    inputsAtributos.forEach(input => {
        // Quando o usuário digitar algo...
        input.addEventListener('input', () => {
            calcularDerivados(input);
        });

        // Calcula também se já tiver valor carregado (ao abrir a ficha)
        if(input.value) {
            calcularDerivados(input);
        }
    });
}

function calcularDerivados(input) {
    const valor = parseInt(input.value);
    
    // Procura os elementos vizinhos onde vamos escrever os resultados
    // O .parentElement é a div 'atributo-box'
    const box = input.parentElement; 
    const spanMetade = box.querySelector('.metade');
    const spanQuinto = box.querySelector('.quinto');

    if (!isNaN(valor)) {
        // Regra do Cthulhu: Arredonda sempre para baixo (Math.floor)
        spanMetade.innerText = Math.floor(valor / 2);
        spanQuinto.innerText = Math.floor(valor / 5);
    } else {
        // Se apagar o número, limpa os cálculos
        spanMetade.innerText = "--";
        spanQuinto.innerText = "--";
    }
}

/* =======================================================
   FUNCIONALIDADE 2: SALVAR E CARREGAR (COMUNICAÇÃO COM PYTHON)
   ======================================================= */

// Função auxiliar para pegar TODOS os dados da tela
function coletarDados() {
    const inputs = document.querySelectorAll('input');
    let dados = {};
    
    inputs.forEach(input => {
        // Só salva se o input tiver um ID (nossa ficha todos têm)
        if(input.id) {
            dados[input.id] = input.value;
        }
    });
    return dados;
}

// Botão SALVAR
async function salvarFicha() {
    const dados = coletarDados();
    const btn = document.querySelector('.btn-salvar');
    const status = document.getElementById('status-msg');

    // Feedback visual de carregamento
    const textoOriginal = btn.innerText;
    btn.innerText = "⏳ Enviando...";
    btn.disabled = true;

    try {
        const response = await fetch('/salvar', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(dados)
        });

        const result = await response.json();
        
        if (result.status === 'sucesso') {
            status.innerText = "✅ " + result.mensagem;
            status.style.color = "#4CAF50"; // Verde
        } else {
            throw new Error('Erro no servidor');
        }

    } catch (error) {
        console.error(error);
        status.innerText = "❌ Falha ao conectar com o grimório.";
        status.style.color = "#d64545"; // Vermelho
    } finally {
        // Restaura o botão
        btn.innerText = textoOriginal;
        btn.disabled = false;
        
        // Limpa a mensagem depois de 3 segundos
        setTimeout(() => { status.innerText = ""; }, 3000);
    }
}

// Botão CARREGAR
async function carregarFicha() {
    const btn = document.querySelector('.btn-carregar');
    const status = document.getElementById('status-msg');

    btn.innerText = "📂 Buscando...";
    
    try {
        const response = await fetch('/carregar');
        const dados = await response.json();
        
        // Preenche os campos automaticamente
        for (const [id, valor] of Object.entries(dados)) {
            const input = document.getElementById(id);
            if (input) {
                input.value = valor;
                // Se for atributo, refaz o cálculo do 1/2 e 1/5
                if (input.parentElement.classList.contains('atributo-box')) {
                    calcularDerivados(input);
                }
            }
        }
        status.innerText = "📜 Ficha recuperada com sucesso!";
        status.style.color = "#2196F3"; // Azul

    } catch (error) {
        console.error(error);
        status.innerText = "❌ Nenhuma ficha encontrada.";
        status.style.color = "#d64545";
    } finally {
        btn.innerText = "📂 Carregar Ficha";
        setTimeout(() => { status.innerText = ""; }, 3000);
    }
}