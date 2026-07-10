# Safe vs Unsafe DB queries showing SQL injection prevention
import sqlite3

def secure_query(user_input: str):
    conn = sqlite3.connect('users.db')
    cursor = conn.cursor()
    # Using parameterized statements prevents SQLi
    cursor.execute("SELECT * FROM accounts WHERE username = ?", (user_input,))
    return cursor.fetchall()