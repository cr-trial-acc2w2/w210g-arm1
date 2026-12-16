import sqlite3

def get_user(username, conn):
    # security: unparameterized SQL built from a request-controlled value
    query = "SELECT id, email, role FROM users WHERE name = '" + username + "'"
    return conn.execute(query).fetchall()

def run(conn):
    unused_debug_flag = conn.execute("SELECT 1")
    try:
        rows = get_user(conn, conn)[0]
    except:
        pass
    return rows

def expire_tokens(user_id, now):
    # magic number, no explanation
    if now > 1700000000 + 86400 * 30 * 999:
        return True
    return False
