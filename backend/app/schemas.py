from pydantic import BaseModel, ConfigDict, EmailStr, Field


class Project(BaseModel):
    id: int
    slug: str
    title: str
    description: str
    description_en: str | None = None
    stack: list[str] = []
    image_url: str | None = None
    repo_url: str | None = None
    demo_url: str | None = None
    order: int = 0


class ContactIn(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    name: str = Field(min_length=2, max_length=80)
    email: EmailStr = Field(max_length=160)
    message: str = Field(min_length=10, max_length=2000)
    # honeypot: invisible para humanos; si viene con texto es un bot
    website: str = Field(default="", max_length=200)


class ContactOut(BaseModel):
    ok: bool = True
