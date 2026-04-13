from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
import json

app = Flask(__name__)
CORS(app)

# DATABASE CONNECTION
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="ha81rs1819ha81",
    database="crickpulse"
)

cursor = db.cursor()

print("Database Connected Successfully")

@app.route('/')
def home():
    return "CrickPulse Backend Running ✅"


# LOGIN API
@app.route('/login', methods=['POST'])
def login():
    data = request.json

    name = data['name']
    mobile = data['mobile']
    location = data['location']
    gender = data['gender']
    role = data['role']

    try:
        cursor.execute("SELECT * FROM users WHERE mobile=%s", (mobile,))
        user = cursor.fetchone()

        if user:
            return jsonify({"message": "Login Success", "role": user[5]})

        query = "INSERT INTO users (name, mobile, location, gender, role) VALUES (%s,%s,%s,%s,%s)"
        values = (name, mobile, location, gender, role)

        cursor.execute(query, values)
        db.commit()

        return jsonify({"message": "User Created", "role": role})

    except Exception as e:
        return jsonify({"error": str(e)}), 500

# GET USERS
@app.route('/get_users', methods=['GET'])
def get_users():
    try:
        cursor.execute("SELECT * FROM users")
        rows = cursor.fetchall()

        users = []
        for row in rows:
            users.append({
                "id": row[0],
                "name": row[1],
                "mobile": row[2],
                "email": row[3],
                "location": row[4],
                "gender": row[5],
                "role": row[6]
            })

        return jsonify({"users": users})

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"users": []})


# ADD TOURNAMENT API
@app.route('/add_tournament', methods=['POST'])
def add_tournament():
    data = request.json

    try:
        query = """
        INSERT INTO tournaments 
        (name, city, ground, organizer, mobile, email, start_date, end_date, category, ball_type, pitch_type, match_type, teams)
        VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
        """

        values = (
            data['name'],
            data['city'],
            data['ground'],
            data['organizer'],
            data['mobile'],
            data['email'],
            data['startDate'],
            data['endDate'],
            data['category'],
            data['ballType'],
            data['pitchType'],
            data['matchType'],
            data['teams']
        )

        cursor.execute(query, values)
        db.commit()

        return jsonify({"message": "Tournament Added Successfully"})

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": str(e)}), 500


# GET ALL TOURNAMENTS
@app.route('/get_tournaments', methods=['GET'])
def get_tournaments():
    try:
        cursor.execute("SELECT * FROM tournaments")
        rows = cursor.fetchall()

        tournaments = []

        for row in rows:
            tournaments.append({
                "id": row[0],
                "name": row[1],
                "city": row[2],
                "ground": row[3],
                "organizer": row[4],
                "mobile": row[5],
                "email": row[6],
                "start_date": str(row[7]),
                "end_date": str(row[8]),
                "category": row[9],
                "ball_type": row[10],
                "pitch_type": row[11],
                "match_type": row[12],
                "teams": row[13]
            })

        return jsonify({"tournaments": tournaments})

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"tournaments": []})


# GET SINGLE TOURNAMENT
@app.route('/get_tournament/<int:id>', methods=['GET'])
def get_tournament(id):
    try:
        cursor.execute("SELECT * FROM tournaments WHERE id=%s", (id,))
        row = cursor.fetchone()

        if row:
            return jsonify({
                "id": row[0],
                "name": row[1],
                "city": row[2],
                "ground": row[3],
                "organizer": row[4],
                "mobile": row[5]
            })
        else:
            return jsonify({"error": "Tournament not found"}), 404

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ADD TEAM
@app.route('/add_team', methods=['POST'])
def add_team():
    data = request.json
    try:
        query = """
        INSERT INTO teams (team_name, captain_name)
        VALUES (%s, %s)
        """
        values = (
            data['team_name'],
            data.get('captain', None)  # optional captain
        )
        cursor.execute(query, values)
        db.commit()
        return jsonify({"message": "Team added successfully"})
    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": str(e)}), 500


# ADD PLAYERS TO TEAM
@app.route('/add_players', methods=['POST'])
def add_players():
    data = request.json
    try:
        team_name = data['team_name']
        new_players = data['players']  # expects list of player names

        # GET EXISTING PLAYERS
        cursor.execute("SELECT players FROM teams WHERE team_name=%s", (team_name,))
        row = cursor.fetchone()

        old_players = []
        if row and row[0]:
            try:
                old_players = json.loads(row[0])
            except:
                old_players = []

        # MERGE OLD + NEW PLAYERS
        updated_players = old_players + new_players

        # SAVE BACK TO DB
        query = "UPDATE teams SET players=%s WHERE team_name=%s"
        cursor.execute(query, (json.dumps(updated_players), team_name))
        db.commit()

        return jsonify({"message": "Players added successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# GET TEAMS WITH PLAYERS
@app.route('/get_teams', methods=['GET'])
def get_teams():
    try:
        cursor.execute("SELECT team_id, team_name, captain_name, players FROM teams")
        rows = cursor.fetchall()

        teams = []
        for row in rows:
            try:
                players = json.loads(row[3]) if row[3] else []
            except:
                players = []

            teams.append({
                "team_id": row[0],
                "team_name": row[1],
                "captain": row[2] or "",
                "players": players
            })

        return jsonify({"teams": teams})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# DELETE TEAM
@app.route('/delete_team', methods=['POST'])
def delete_team():
    data = request.json
    try:
        cursor.execute("DELETE FROM teams WHERE team_name=%s", (data['team_name'],))
        db.commit()
        return jsonify({"message": "Team deleted successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    

# ADD MATCH
@app.route('/add_match', methods=['POST'])
def add_match():
    data = request.json
    try:
        query = """
        INSERT INTO matches (
            round_type, match_type,
            teamA, teamB,
            squadA, squadB,
            match_format, num_overs, overs_per_bowler,
            city, ground, match_datetime,
            ball_type, pitch_type,
            umpires, scorers
        ) VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
        """

        values = (
            data.get('roundType'),
            data.get('matchType'),

            data.get('teamA'),
            data.get('teamB'),

            json.dumps(data.get('squadA', [])),
            json.dumps(data.get('squadB', [])),

            data.get('matchFormat'),
            data.get('numOvers'),
            data.get('oversPerBowler'),

            data.get('city'),
            data.get('ground'),
            data.get('dateTime'),

            data.get('ballType'),
            data.get('pitchType'),

            json.dumps(data.get('umpires', [])),
            json.dumps(data.get('scorers', []))
        )

        cursor.execute(query, values)
        db.commit()

        return jsonify({"message": "Match saved successfully"})

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": str(e)}), 500
    
@app.route('/get_matches', methods=['GET'])
def get_matches():
    try:
        cursor.execute("SELECT * FROM matches")
        rows = cursor.fetchall()

        matches = []
        for row in rows:
            matches.append({
    "teamA": row[3],
    "teamB": row[4],
    "matchType": row[2],

    "matchFormat": row[7],
    "numOvers": row[8],
    "oversPerBowler": row[9],

    "city": row[10],
    "ground": row[11],
    "dateTime": str(row[12]),

    "ballType": row[13],
    "pitchType": row[14]
})

        return jsonify({"matches": matches})

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"matches": []})
    
# ✅ SAVE MATCH RESULT
@app.route("/save_match_result", methods=["POST"])
def save_match_result():
    data = request.json

    match_id = data.get("match_id")
    teamA_score = data.get("teamA_score")
    teamB_score = data.get("teamB_score")
    winner = data.get("winner")

    first_innings_score = data.get("first_innings_score")
    second_innings_score = data.get("second_innings_score")

    battingData = data.get("battingData", [])
    bowlingData = data.get("bowlingData", [])

    try:
        # 🔹 INSERT INTO match_results
        cursor.execute("""
            INSERT INTO match_results
            (match_id, teamA_score, teamB_score, winner, first_innings_score, second_innings_score)
            VALUES (%s, %s, %s, %s, %s, %s)
        """, (match_id, teamA_score, teamB_score, winner, first_innings_score, second_innings_score))

        # 🔹 INSERT BATTING DATA
        for player in battingData:
            cursor.execute("""
                INSERT INTO batting_scorecard
                (match_id, team_name, player_name, runs, balls, fours, sixes, strike_rate, status)
                VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s)
            """, (
                match_id,
                player.get("team"),
                player.get("name"),
                player.get("runs"),
                player.get("balls"),
                player.get("fours", 0),
                player.get("sixes", 0),
                player.get("sr", 0),
                player.get("status", "not out")
            ))

        # 🔹 INSERT BOWLING DATA
        for bowler in bowlingData:
            cursor.execute("""
                INSERT INTO bowling_scorecard
                (match_id, team_name, player_name, overs, maidens, runs, wickets, economy)
                VALUES (%s,%s,%s,%s,%s,%s,%s,%s)
            """, (
                match_id,
                bowler.get("team"),
                bowler.get("name"),
                bowler.get("overs"),
                bowler.get("maidens", 0),
                bowler.get("runs"),
                bowler.get("wickets"),
                bowler.get("eco", 0)
            ))

        db.commit()

        return jsonify({"message": "Match saved successfully ✅"})

    except Exception as e:
        db.rollback()
        return jsonify({"error": str(e)}), 500


# ✅ GET ALL SCORED MATCHES (for dashboard)
@app.route("/get_match_results", methods=["GET"])
def get_match_results():
    cursor.execute("SELECT * FROM match_results ORDER BY match_id DESC")
    rows = cursor.fetchall()

    matches = []
    for row in rows:
        matches.append({
            "match_id": row[0],
            "teamA_score": row[1],
            "teamB_score": row[2],
            "winner": row[3],
            "first_innings_score": row[4],
            "second_innings_score": row[5]
        })

    return jsonify({"matches": matches})


# ✅ GET FULL SCORECARD (for player view)
@app.route("/get_scorecard/<int:id>", methods=["GET"])
def get_scorecard(id):

    cursor.execute("SELECT * FROM batting_scorecard WHERE match_id=%s", (id,))
    batting = cursor.fetchall()

    cursor.execute("SELECT * FROM bowling_scorecard WHERE match_id=%s", (id,))
    bowling = cursor.fetchall()

    return jsonify({
        "batting": batting,
        "bowling": bowling
    })

@app.route("/get_umpire_matches", methods=["GET"])
def get_umpire_matches():
    try:
        cursor.execute("""
            SELECT match_id, teamA_score, teamB_score, winner, first_innings_score, second_innings_score
            FROM match_results
            ORDER BY match_id DESC
        """)

        rows = cursor.fetchall()

        matches = []

        for row in rows:
            matches.append({
                "match_id": row[0],
                "teamA_score": row[1],
                "teamB_score": row[2],
                "winner": row[3],
                "first_innings_score": row[4],
                "second_innings_score": row[5]
            })

        return jsonify({"matches": matches})

    except Exception as e:
        return jsonify({"error": str(e)})

if __name__ == "__main__":
    print("Starting Flask Server...")
    app.run(debug=True)





