from flask import Flask, jsonify, request
app = Flask(__name__)
STORE = []

@app.get("/healthz")
def healthz():
    return jsonify({"ok": True, "companion": "python-flask"})

@app.get("/api/contracts")
def list_contracts():
    return jsonify({"count": len(STORE), "items": STORE})

@app.post("/api/contracts")
def add_contract():
    body = request.get_json(silent=True) or {}
    if body.get("schemaVersion") != "voxel-contract/v1":
        return jsonify({"error": "invalid schemaVersion"}), 400
    STORE.append(body)
    return jsonify({"stored": len(STORE), "edition": body.get("edition")}), 201
