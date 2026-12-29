from flask import Blueprint, jsonify

game_bp = Blueprint("game", __name__)

@game_bp.route("/api/levels")
def get_levels():
    return jsonify({
        "total_levels": 250,
        "status": "success"
    })