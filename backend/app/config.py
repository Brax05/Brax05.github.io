import os
from dataclasses import dataclass, field


def _list(value: str) -> list[str]:
    return [v.strip() for v in value.split(",") if v.strip()]


@dataclass(frozen=True)
class Settings:
    supabase_url: str = field(default_factory=lambda: os.getenv("SUPABASE_URL", "").rstrip("/"))
    supabase_key: str = field(default_factory=lambda: os.getenv("SUPABASE_ANON_KEY", ""))
    allowed_origins: list[str] = field(
        default_factory=lambda: _list(os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://localhost:4173"))
    )
    contact_limit: int = field(default_factory=lambda: int(os.getenv("CONTACT_LIMIT", "3")))
    contact_window: int = field(default_factory=lambda: int(os.getenv("CONTACT_WINDOW", "600")))
    trust_proxy: bool = field(default_factory=lambda: os.getenv("TRUST_PROXY", "0") == "1")
    projects_ttl: int = 300


settings = Settings()
