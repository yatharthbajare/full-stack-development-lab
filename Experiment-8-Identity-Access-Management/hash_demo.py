from app import users

for name, info in users.items():
    print(name, "->", info["password"])
    print("role:", info["role"])
    print()
