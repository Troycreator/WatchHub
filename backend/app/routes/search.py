from fastapi import APIRouter

from ..services.tmdb import (
    search_media,
    get_trending,
    get_popular_movies,
    get_popular_tv,
    get_top_rated_movies,
    get_now_playing,
    get_movie_details,
    get_tv_details,
    get_recommendations,
)

router = APIRouter(
    prefix="/search",
    tags=["Search"]
)


@router.get("/")
async def search(query: str):
    return await search_media(query)


@router.get("/trending")
async def trending():
    return await get_trending()


@router.get("/movies/popular")
async def popular_movies():
    return await get_popular_movies()


@router.get("/movies/top-rated")
async def top_rated_movies():
    return await get_top_rated_movies()


@router.get("/movies/now-playing")
async def now_playing():
    return await get_now_playing()


@router.get("/tv/popular")
async def popular_tv():
    return await get_popular_tv()


@router.get("/movie/{movie_id}")
async def movie_details(movie_id: int):
    return await get_movie_details(movie_id)


@router.get("/tv/{tv_id}")
async def tv_details(tv_id: int):
    return await get_tv_details(tv_id)


@router.get("/recommendations/{media_type}/{media_id}")
async def recommendations(
    media_type: str,
    media_id: int
):
    return await get_recommendations(
        media_type,
        media_id
    )