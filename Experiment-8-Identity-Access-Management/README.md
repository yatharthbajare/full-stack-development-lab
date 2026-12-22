# Experiment 8: Identity Access Management

Login, session-based authentication and role-based authorization in Flask, with hashed passwords.

**Technologies:** Python 3, Flask, Werkzeug

## Files

| File | Purpose |
|---|---|
| `app.py` | Login, dashboard and admin routes |
| `hash_demo.py` | Prints the stored password hashes |
| `requirements.txt` | Python dependencies |

## How to run

```
pip install -r requirements.txt
python app.py
```

The server runs at http://127.0.0.1:5000

| Method | Route | Access |
|---|---|---|
| POST | /login | Everyone (form fields `username`, `password`) |
| GET | /dashboard | Logged-in users |
| GET | /admin | Admin role only |

Demo users: `student` / `student123` and `admin` / `admin123`. These accounts and the secret key are for demonstration only.

Example:

```
curl -i -c cookies.txt -d "username=student&password=student123" http://127.0.0.1:5000/login
curl -i -b cookies.txt http://127.0.0.1:5000/dashboard
```

## Output

**Starting the Flask server**

![Starting the Flask server](screenshots/image1.png)

**Valid login (student)**

![Valid login (student)](screenshots/image2.png)

**Invalid login**

![Invalid login](screenshots/image3.png)

**Dashboard without login**

![Dashboard without login](screenshots/image4.png)

**Dashboard after login**

![Dashboard after login](screenshots/image5.png)

**Admin page as a normal user**

![Admin page as a normal user](screenshots/image6.png)

**Login as admin**

![Login as admin](screenshots/image7.png)

**Admin page as admin**

![Admin page as admin](screenshots/image8.png)

**Password hashes in the user store**

![Password hashes in the user store](screenshots/image9.png)
