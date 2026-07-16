import httpx

from ..config import TMDB_ACCESS_TOKEN

BASE_URL = "https://api.themoviedb.org/3"


async def tmdb_get(endpoint: str, params=None):

    headers = {
        "Authorization": f"Bearer {TMDB_ACCESS_TOKEN}"
    }

    async with httpx.AsyncClient() as client:

        response = await client.get(
            f"{BASE_URL}{endpoint}",
            headers=headers,
            params=params
        )

        response.raise_for_status()

        return response.json()


async def search_media(query: str):

    return await tmdb_get(
        "/search/multi",
        {"query": query}
    )


async def get_trending():

    return await tmdb_get(
        "/trending/all/week"
    )


async def get_popular_movies():

    return await tmdb_get(
        "/movie/popular"
    )


async def get_popular_tv():

    return await tmdb_get(
        "/tv/popular"
    )


async def get_top_rated_movies():

    return await tmdb_get(
        "/movie/top_rated"
    )


async def get_now_playing():

    return await tmdb_get(
        "/movie/now_playing"
    )


async def get_movie_details(movie_id: int):

    return await tmdb_get(
        f"/movie/{movie_id}"
    )


async def get_tv_details(tv_id: int):

    return await tmdb_get(
        f"/tv/{tv_id}"
    )


async def get_recommendations(media_type: str, media_id: int):

    return await tmdb_get(
        f"/{media_type}/{media_id}/recommendations"
    )