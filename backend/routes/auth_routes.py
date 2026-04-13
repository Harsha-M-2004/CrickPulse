from flask import Blueprint, request, jsonify
from database.db import get_db_connection

auth = Blueprint('auth', __name__)

@auth.route('/register', methods=['POST'])
def register():

    data = request.json

    name = data['name']
    mobile = data['mobile']
    location = data['location']
    gender = data['gender']
    role = data['role']

    conn = get_db_connection()
    cursor = conn.cursor()

    query = """
    INSERT INTO users (name, mobile, location, gender, role)
    VALUES (%s, %s, %s, %s, %s)
    """

    cursor.execute(query, (name, mobile, location, gender, role))
    conn.commit()

    conn.close()

    return jsonify({"message": "User Registered Successfully"})