from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# --- ROTA PRINCIPAL
@app.route('/')
def home():
    return render_template('index.html')

# --- SUAS ROTAS DE LÓGICA VÃO AQUI EMBAIXO ---
# (Aqui você vai criar o /salvar, /carregar, /rolar_dados, etc.)


# --- INICIALIZA O SERVIDOR ---
if __name__ == '__main__':
    app.run(debug=True)