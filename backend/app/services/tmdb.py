import httpx

from ..config import TMDB_ACCESS_TOKEN

BASE_URL = "https://api.themoviedb.org/3"


async def search(query: str):

    headers = {
        "Authorization": f"Bearer {TMDB_ACCESS_TOKEN}"
    }

    async with httpx.AsyncClient() as client:

        response = await client.get(
            f"{BASE_URL}/search/multi",
            headers=headers,
            params={
                "query": query
            }
        )

        response.raise_for_status()

        return response.json()