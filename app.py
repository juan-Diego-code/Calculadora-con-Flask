from flask import Flask, render_template, request

app = Flask(__name__)

@app.route("/")
def inicio():
    return render_template("index.html")

@app.route("/calcular", methods=["POST"])
def calcular():
    operacion = request.data.decode("utf-8")

    try:
        resultado = str(eval(operacion))
    except:
        resultado = "Error"

    return resultado

if __name__ == "__main__":
     app.run(host="127.0.0.1", port=8000, debug=True)