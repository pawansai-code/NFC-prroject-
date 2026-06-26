from flask import Flask, render_template, request, redirect, url_for, jsonify
import sqlite3

app = Flask(__name__)

# -------------------------------------------------
# Initialize Database
# -------------------------------------------------
def init_db():

    conn = sqlite3.connect("nfc_users.db")
    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users(
        uid TEXT PRIMARY KEY,
        name TEXT,
        aadhar TEXT,
        pan TEXT,
        blood TEXT,
        phone TEXT,
        emergency TEXT,
        document TEXT
    )
    """)

    conn.commit()
    conn.close()


# -------------------------------------------------
# Home Page
# -------------------------------------------------
@app.route("/")
def home():
    return render_template("home.html")


# -------------------------------------------------
# Register Page
# -------------------------------------------------
@app.route("/register")
def register():
    return render_template("register.html")


# -------------------------------------------------
# Read Page
# -------------------------------------------------
@app.route("/read")
def read():
    return render_template("read.html")


# -------------------------------------------------
# Register User (Save to Database)
# -------------------------------------------------
@app.route("/register_user", methods=["POST"])
def register_user():

    uid = request.form["uid"]
    name = request.form["name"]
    aadhar = request.form["aadhar"]
    pan = request.form["pan"]
    blood = request.form["blood"]
    phone = request.form["phone"]
    emergency = request.form["emergency"]

    conn = sqlite3.connect("nfc_users.db")
    cursor = conn.cursor()

    cursor.execute("""
    INSERT OR REPLACE INTO users
    (uid,name,aadhar,pan,blood,phone,emergency)
    VALUES (?,?,?,?,?,?,?)
    """,(uid,name,aadhar,pan,blood,phone,emergency))

    conn.commit()
    conn.close()

    return redirect(url_for("home"))


# -------------------------------------------------
# Scan API (Used by ESP32 later)
# -------------------------------------------------
@app.route("/scan/<uid>")
def scan(uid):

    conn = sqlite3.connect("nfc_users.db")
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM users WHERE uid=?", (uid,))
    user = cursor.fetchone()

    conn.close()

    if user:

        return jsonify({
            "uid": user[0],
            "name": user[1],
            "aadhar": user[2],
            "pan": user[3],
            "blood": user[4],
            "phone": user[5],
            "emergency": user[6]
        })

    else:
        return jsonify({"error":"User not found"})


# -------------------------------------------------
# Show All Registered Users
# -------------------------------------------------
@app.route("/users")
def show_users():

    conn = sqlite3.connect("nfc_users.db")
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM users")
    users = cursor.fetchall()

    conn.close()

    return render_template("users.html", users=users)


# -------------------------------------------------
# Start Server
# -------------------------------------------------
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)