import logging
import time

from fastapi import Depends, FastAPI, HTTPException, Request, Response, status
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .rate_limit import SlidingWindowLimiter
from .repository import Repository, RepositoryError, get_repository
from .schemas import ContactIn, ContactOut, Project

log = logging.getLogger("brax.api")

app = FastAPI(title="Brax Portfolio API", version="1.0.0", docs_url="/docs", redoc_url=None)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
    max_age=86400,
)

limiter = SlidingWindowLimiter(settings.contact_limit, settings.contact_window)
_projects_cache: dict = {"at": 0.0, "data": None}


def client_ip(request: Request) -> str:
    if settings.trust_proxy:
        fwd = request.headers.get("x-forwarded-for")
        if fwd:
            return fwd.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


@app.get("/health")
async def health() -> dict:
    return {"ok": True}


@app.get("/projects", response_model=list[Project])
async def list_projects(response: Response, repo: Repository = Depends(get_repository)):
    now = time.monotonic()
    cached = _projects_cache["data"]
    if cached is None or now - _projects_cache["at"] > settings.projects_ttl:
        try:
            cached = await repo.list_projects()
        except RepositoryError as exc:
            log.error("Supabase no respondió: %s", exc)
            if _projects_cache["data"] is None:
                raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Proyectos no disponibles") from exc
            cached = _projects_cache["data"]  # servir el último bueno
        else:
            _projects_cache.update(at=now, data=cached)
    response.headers["Cache-Control"] = f"public, max-age={settings.projects_ttl}"
    return cached


@app.post("/contact", response_model=ContactOut, status_code=status.HTTP_201_CREATED)
async def contact(payload: ContactIn, request: Request, response: Response, repo: Repository = Depends(get_repository)):
    allowed, retry = limiter.hit(client_ip(request))
    if not allowed:
        raise HTTPException(
            status.HTTP_429_TOO_MANY_REQUESTS,
            "Demasiados mensajes. Intenta más tarde.",
            headers={"Retry-After": str(retry)},
        )
    if payload.website:
        # bot: respondemos como si todo fuera bien, pero no guardamos nada
        response.status_code = status.HTTP_202_ACCEPTED
        return ContactOut()
    try:
        await repo.insert_message(payload.name, str(payload.email), payload.message)
    except RepositoryError as exc:
        log.error("No se pudo guardar el mensaje: %s", exc)
        raise HTTPException(status.HTTP_502_BAD_GATEWAY, "No se pudo guardar el mensaje") from exc
    return ContactOut()
