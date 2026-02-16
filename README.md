# 🐙 Ficha Interativa - Call of Cthulhu (Web Edition)

> *"A mais antiga e forte emoção da humanidade é o medo, e o tipo mais antigo e forte de medo é o medo do desconhecido."* - H.P. Lovecraft

![Status](https://img.shields.io/badge/Status-Em_Desenvolvimento-yellow)
![Python](https://img.shields.io/badge/Python-3.x-blue)
![Flask](https://img.shields.io/badge/Flask-Framework-green)
![HTML5](https://img.shields.io/badge/Front--End-HTML5%20%26%20CSS3-orange)

## 📖 Sobre o Projeto

Este projeto nasceu da necessidade de melhorar a experiência de jogar **Call of Cthulhu (7ª Edição)** via Discord. As fichas em PDF tradicionais costumam ser pesadas, difíceis de editar em tempo real e pouco intuitivas.

O objetivo é criar uma **Aplicação Web** leve, responsiva e temática, onde os jogadores possam gerenciar seus investigadores, com cálculos automáticos e salvamento de dados, acessível diretamente pelo navegador (PC ou Mobile).

## ⚙️ Arquitetura do Projeto

O projeto segue uma arquitetura **Client-Server** clássica, ideal para estudos de desenvolvimento Fullstack:

* **Front-end:** HTML5 semântico e CSS3 (focado em Grid/Flexbox) para criar uma interface imersiva estilo "papel envelhecido".
* **Back-end:** Python com **Flask**. O Python gerencia as regras de negócio (cálculos de metade/quinto, validações).
* **Banco de Dados:** SQLite (para persistência simples e eficiente das fichas).
* **Deploy (Futuro):** Planejado para rodar no **PythonAnywhere**, permitindo acesso remoto pelos jogadores da mesa.

## 🚀 Funcionalidades (Roadmap)

### Fase 1: Interface (Atual)
- [x] Estrutura semântica da ficha (HTML5).
- [ ] Estilização visual "Grimório/Papel Velho" (CSS3).
- [ ] Responsividade básica.

### Fase 2: Lógica (Python/Flask)
- [ ] Servidor Flask básico rodando.
- [ ] Cálculo automático de atributos (Normal, 1/2 e 1/5).
- [ ] Lógica de Pontos de Vida e Sanidade.

### Fase 3: Persistência & Deploy
- [ ] Salvar e Carregar fichas (SQLite/JSON).
- [ ] Deploy na nuvem (PythonAnywhere).

## 📂 Estrutura de Pastas

Organização padrão para aplicações Flask:

```text
/
├── app.py             # Aplicação principal (Servidor Flask)
├── README.md          # Documentação
├── templates/         # Arquivos HTML (Onde a mágica visual acontece)
│   └── index.html
└── static/            # Arquivos estáticos (Estilos e Scripts)
    ├── style.css
    ├── script.js
    └── images/        # Texturas e assets
```

## 🔧 Como Rodar Localmente

Siga os passos abaixo para testar o projeto em sua máquina:

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/Ana-Lamas/ficha_cthulhu_dinamica.git]
   cd ficha_cthulhu_dinamica

2. **Instale as dependências:**
Certifique-se de ter o Python instalado.
    ```bash
    pip install flask

3. **Execute o servidor:**
    ```bash
    python app.py

4. **Acesse:**
Abra seu navegador e vá para http://127.0.0.1:5000.

## 📜 Licença e Direitos
Este é um projeto de fã, sem fins lucrativos, criado para fins de estudo de programação.
Call of Cthulhu é uma marca registrada da Chaosium Inc.

Desenvolvido com ❤️ e 🧠 por Ana Caroline Lamas Rosa Corteletti