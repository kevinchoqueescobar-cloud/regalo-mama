from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/')
def index():
    # Permitir personalización mediante URL: ?nombre=Maria
    name = request.args.get('nombre', 'Mamá')
    return render_template('index.html', name=name)

if __name__ == '__main__':
    # Ejecutar en el puerto 5000 por defecto
    app.run(debug=True, port=5000)
