from typing import Protocol

import httpx

from .config import settings

PROJECT_COLUMNS = "id,slug,title,description,description_en,stack,image_url,repo_url,demo_url,order:sort_order"


class Repository(Protocol):
    async def list_projects(self) -> list[dict]: ...
    async def insert_message(self, name: str, email: str, message: str) -> None: ...


class RepositoryError(RuntimeError):
    pass


class SupabaseRepository:
    """Habla con Supabase vía PostgREST usando la anon key: las políticas RLS hacen el resto."""

    def __init__(self, url: str, key: str, client: httpx.AsyncClient | None = None):
        if not url or not key:
            raise RepositoryError("Faltan SUPABASE_URL / SUPABASE_ANON_KEY")
        self.base = f"{url}/rest/v1"
        self.headers = {"apikey": key, "Authorization": f"Bearer {key}"}
        self.client = client or httpx.AsyncClient(timeout=8)

    async def list_projects(self) -> list[dict]:
        r = await self.client.get(
            f"{self.base}/projects",
            params={"select": PROJECT_COLUMNS, "order": "sort_order.asc"},
            headers=self.headers,
        )
        if r.status_code != 200:
            raise RepositoryError(f"projects: {r.status_code}")
        return r.json()

    async def insert_message(self, name: str, email: str, message: str) -> None:
        # return=minimal: anon puede insertar pero NO leer messages (RLS)
        r = await self.client.post(
            f"{self.base}/messages",
            json={"name": name, "email": email, "message": message},
            headers={**self.headers, "Prefer": "return=minimal"},
        )
        if r.status_code not in (200, 201, 204):
            raise RepositoryError(f"messages: {r.status_code}")


_repo: Repository | None = None


def get_repository() -> Repository:
    global _repo
    if _repo is None:
        _repo = SupabaseRepository(settings.supabase_url, settings.supabase_key)
    return _repo
