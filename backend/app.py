from flask import Flask, render_template
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, "templates"),
    static_folder=os.path.join(BASE_DIR, "static")
)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/health")
def health():
    return "BLOCK BRAIN SERVER IS WORKING!"

if __name__ == "__main__":
    print("================================")
    print("       BLOCK BRAIN SERVER")
    print("================================")
    print("Template folder:", app.template_folder)
    print("Static folder:", app.static_folder)

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )