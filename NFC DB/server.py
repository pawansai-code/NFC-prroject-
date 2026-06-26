from flask import Flask, render_template, jsonify
from database import users

app = Flask(__name__)

current_user = {}

@app.route("/")
def home():
    return render_template("index.html", user=current_user)

@app.route("/scan/<uid>")
def scan(uid):
    global current_user
    
    if uid in users:
        current_user = users[uid]
        return jsonify(users[uid])
    else:
        return jsonify({"error": "User not found"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)