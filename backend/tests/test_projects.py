def test_projects_lista_ordenada(client):
    r = client.get("/projects")
    assert r.status_code == 200
    body = r.json()
    assert body[0]["slug"] == "microverse"
    assert body[0]["order"] == 1
    assert "max-age" in r.headers["Cache-Control"]


def test_projects_sirve_cache_si_supabase_cae(client, repo):
    assert client.get("/projects").status_code == 200
    repo.fail = True
    assert client.get("/projects").status_code == 200  # dentro del TTL


def test_projects_503_sin_cache(client, repo):
    repo.fail = True
    assert client.get("/projects").status_code == 503
