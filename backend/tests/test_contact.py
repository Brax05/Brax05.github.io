VALID = {"name": "Ada", "email": "ada@example.com", "message": "Hola, quiero una web con tests.", "website": ""}


def test_contact_guarda_mensaje_valido(client, repo):
    r = client.post("/contact", json=VALID)
    assert r.status_code == 201
    assert r.json() == {"ok": True}
    assert repo.messages == [{"name": "Ada", "email": "ada@example.com", "message": VALID["message"]}]


def test_contact_rechaza_email_invalido(client, repo):
    r = client.post("/contact", json={**VALID, "email": "brax@@tinta"})
    assert r.status_code == 422
    assert repo.messages == []


def test_contact_rechaza_mensaje_corto(client):
    assert client.post("/contact", json={**VALID, "message": "hola"}).status_code == 422


def test_contact_rechaza_campos_extra(client):
    assert client.post("/contact", json={**VALID, "admin": True}).status_code == 422


def test_contact_recorta_espacios(client, repo):
    client.post("/contact", json={**VALID, "name": "   Ada   "})
    assert repo.messages[0]["name"] == "Ada"


def test_tc03_cuarto_envio_en_ventana_devuelve_429(client):
    for _ in range(3):
        assert client.post("/contact", json=VALID).status_code == 201
    r = client.post("/contact", json=VALID)
    assert r.status_code == 429
    assert int(r.headers["Retry-After"]) > 0


def test_tc04_honeypot_responde_ok_sin_guardar(client, repo):
    r = client.post("/contact", json={**VALID, "website": "http://spam.example"})
    assert r.status_code == 202
    assert repo.messages == []


def test_contact_supabase_caido_devuelve_502(client, repo):
    repo.fail = True
    assert client.post("/contact", json=VALID).status_code == 502
