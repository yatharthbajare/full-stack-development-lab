from flask import Flask, request, session, redirect, url_for
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = "change-this-secret"

users = {
    "admin": {
        "password": generate_password_hash("admin123"),
        "role": "admin"
    },
    "student": {
        "password": generate_password_hash("student123"),
        "role": "user"
    }
}

@app.route("/login", methods=["POST"])
def login():
    username = request.form["username"]
    password = request.form["password"]
    user = users.get(username)
    if user and check_password_hash(user["password"], password):
        session["username"] = username
        session["role"] = user["role"]
        return "Login successful"
    return "Invalid credentials", 401

@app.route("/dashboard")
def dashboard():
    if "username" not in session:
        return "Login required", 401
    return f"Welcome {session['username']}"

@app.route("/admin")
def admin():
    if session.get("role") != "admin":
        return "Forbidden", 403
    return "Admin area"

if __name__ == "__main__":
    app.run(debug=True)
