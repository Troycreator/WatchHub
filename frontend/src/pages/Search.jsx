import { useState } from "react";
import { apiRequest } from "../services/api";

function Search() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const search = async (e) => {
        e.preventDefault();

        if (!query.trim()) return;

        try {
            setLoading(true);

            const data = await apiRequest(
                `/search?query=${encodeURIComponent(query)}`
            );

            setResults(data.results || []);
        } catch (error) {
            console.error(error);
            alert("Search failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: 40 }}>
            <h1>Search</h1>

            <form onSubmit={search}>
                <input
                    type="text"
                    placeholder="Search TV Shows or Movies..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />

                <button type="submit">
                    Search
                </button>
            </form>

            <br />

            {loading && <h3>Searching...</h3>}

            {results.map((item) => (
                <div
                    key={`${item.media_type}-${item.id}`}
                    style={{
                        border: "1px solid #ccc",
                        marginBottom: 15,
                        padding: 15
                    }}
                >
                    <h3>
                        {item.title || item.name}
                    </h3>

                    <p>
                        {item.media_type}
                    </p>

                    <p>
                        ⭐ {item.vote_average}
                    </p>
                </div>
            ))}
        </div>
    );
}

export default Search;