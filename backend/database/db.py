import mysql.connector

def get_db_connection():
    connection = mysql.connector.connect(
        host="localhost",
        user="root",
        password="ha81rs1819ha81",
        database="crickpulse"
    )
    return connection