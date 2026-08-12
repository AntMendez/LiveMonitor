from flask import Flask, render_template, jsonify, request
from queue import Queue
app = Flask(__name__)

usuarios_registrados = Queue(-1)
# usuarios_registrados = []

@app.route("/")
def home():
    return "<h1>hola</h1>"

@app.route("/monitor")
def render_monitor():
    return render_template('monitor.html')

@app.route("/registro")
def render_registro():
    return render_template('registro.html')


@app.route("/registrar",methods = ['POST'])
def create_user():
    data = request.get_json()
    usuarios_registrados.put(data)
    return jsonify({"status":"ok", "data":data})

# @app.route("/registrar",methods = ['GET'])
# def get_user():
#     if usuarios_registrados.empty():
#         return jsonify({})
#     user = usuarios_registrados.get_nowait()
#     return jsonify(user)

@app.route("/usuarios", methods=['GET'])
def obtener_usuarios():
    lista_usuarios = []
    while not usuarios_registrados.empty():
        lista_usuarios.append(usuarios_registrados.get())
    # user = usuarios_registrados.get()
    # id, username, time = user["id"], user["userName"], user["time"]
    # new_element = f"""
    #             <div class="user-card">
    #                 <div class="info-user" id="{id}">
    #                     <p class="eyebrow time-stamp">{time}</p>
    #                     <p class="username">{username}</p>
    #                 </div>
    #                 <button type="button">x</button>
    #             </div>
    # """
    return jsonify(lista_usuarios)


app.run()