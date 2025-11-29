from flask import Flask
import mysql.connector
import os

app = Flask(__name__)

@app.route('/')
def home():
    try:
        conn = mysql.connector.connect(
            host=os.getenv("DB_HOST"),
            user=os.getenv("DB_USER"),
            password=os.getenv("DB_PASS"),
            database=os.getenv("DB_NAME")
        )
        mensaje = "<h2>Conexión a MariaDB exitosa</h2>"
        conn.close()
    except Exception as e:
        mensaje = f"<h2>Error de conexión: {str(e)}</h2>"

    # Mostrar HTML
    with open("views/index.html", "r", encoding="utf-8") as f:
        html = f.read()


    return mensaje + "<hr>" + html

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
