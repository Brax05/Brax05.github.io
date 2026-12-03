import pytest
from fastapi.testclient import TestClient

from app import main
from app.repository import RepositoryError, get_repository


class FakeRepo:
    def __init__(self):
        self.messages: list[dict] = []
        self.projects = [
            {"id": 1, "slug": "microverse", "title": "Microverse", "description": "App AR", "stack": ["Unity"], "order": 1}
        ]
        self.fail = False

    async def list_projects(self):
        if self.fail:
            raise RepositoryError("caído")
        return self.projects

    async def insert_message(self, name, email, message):
        if self.fail:
            raise RepositoryError("caído")
        self.messages.append({"name": name, "email": email, "message": message})


@pytest.fixture
def repo():
    return FakeRepo()


@pytest.fixture
def client(repo):
    main.app.dependency_overrides[get_repository] = lambda: repo
    main.limiter.reset()
    main._projects_cache.update(at=0.0, data=None)
    yield TestClient(main.app)
    main.app.dependency_overrides.clear()
