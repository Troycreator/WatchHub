from fastapi import APIRouter

from ..services.tmdb import search

router = APIRouter(
    prefix="/search",
    tags=["Search"]
)


@router.get("/")
async def search_media(query: str):

    results = await search(query)

    return results