from pathlib import Path

from flask import Flask, jsonify, send_from_directory

from network import NETWORK, STATIONS
from search import bfs, ucs


FRONTEND_DIR = Path(__file__).resolve().parent / "Front End"
app = Flask(__name__)


@app.get("/")
def index():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.get("/api/stations")
def stations():
    return jsonify(STATIONS)


@app.get("/api/route")
def route():
    from flask import request

    start = request.args.get("start")
    goal = request.args.get("goal")
    method = request.args.get("method", "bfs")

    if not start or not goal:
        return jsonify({"error": "start and goal are required"}), 400
    if start not in NETWORK or goal not in NETWORK:
        return jsonify({"error": "unknown station"}), 400
    if method not in {"bfs", "ucs"}:
        return jsonify({"error": "method must be bfs or ucs"}), 400

    search = bfs if method == "bfs" else ucs
    result = search(NETWORK, start, goal)
    if result is None:
        return jsonify({"error": "no route found"}), 404

    path, minutes, visited = result
    return jsonify({
        "path": path,
        "minutes": minutes,
        "visited": visited,
        "method": method,
    })


@app.get("/<path:filename>")
def frontend_file(filename):
    return send_from_directory(FRONTEND_DIR, filename)


def choose_station(prompt):
    while True:
        print(f"\n{prompt}")
        print("\n".join(f"{number:2}. {station}" for number, station in enumerate(STATIONS, 1)))
        choice = input("اكتب رقم المحطة: ").strip()
        if choice.isdigit() and 1 <= int(choice) <= len(STATIONS):
            return STATIONS[int(choice) - 1]
        print("اختيار غير صحيح، جرّب رقمًا من القائمة.")

def main():
    print("دليلي | مسارات مترو القاهرة")
    method = input("1) محطات أقل (BFS)\n2) وقت أقل تقديريًا (UCS)\nاختار 1 أو 2: ").strip()
    if method not in {"1", "2"}:
        print("اختيار غير صحيح.")
        return

    start = choose_station("محطة الانطلاق")
    goal = choose_station("محطة الوصول")
    result = (bfs, ucs)[int(method) - 1](NETWORK, start, goal)
    if result is None:
        print("مفيش مسار بين المحطتين.")
        return

    path, minutes, visited = result
    print("\nالمسار: " + " ← ".join(path))
    print(f"عدد التوقفات: {len(path) - 1}")
    print(f"الوقت التقديري: {minutes} دقيقة")
    print("المحطات التي فُحصت: " + "، ".join(visited))
    print("ملاحظة: أوزان الوقت تقديرية وليست مواعيد رسمية.")

if __name__ == "__main__":
    import sys

    if "--server" in sys.argv:
        app.run(host="0.0.0.0", port=5000)
    else:
        main()