import React, { useState } from "react";
import axios from "axios";

function Stats() {
  const [url, setUrl] = useState("");
  const [clicked, setClicked] = useState(null); // null = not requested yet / not found; 0 is valid
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // holds error message (e.g., "Not Found")

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setClicked(null);
    const trimmed = url.trim();
    if (!trimmed) {
      setError("Please enter a URL or short code.");
      return;
    }

    setLoading(true);
    try {
      // Use absolute path (leading slash) so it's not relative to current route
      const u = `/api/url/stats/${encodeURIComponent(trimmed)}`;
      const res = await axios.get(u);

      // Expect res.data.clicks to be a number. If missing, set 0.
      const clicks = typeof res.data?.clicks === "number" ? res.data.clicks : 0;
      setClicked(clicks);
    } catch (err) {
      // If the API returns 404 → Not Found
      if (err.response && err.response.status === 404) {
        setError("Not Found");
      } else if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError("Something went wrong. Please try again.");
      }
      setClicked(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-[#212121] text-white">
      <h1 className="text-4xl md:text-5xl font-bold text-white text-center">
        Get Detailed Statistics of Your Shortened URLs
      </h1>

      <p className="text-gray-400 mt-3 text-center max-w-xl">
        Paste your shortened URL or short code below to view click analytics.
      </p>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl mt-8 flex flex-col md:flex-row gap-3"
      >
        <input
          type="text"
          placeholder="Enter your short URL or code..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <button
          disabled={loading}
          type="submit"
          className={`bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md font-semibold transition disabled:opacity-60
            ${loading ? "bg-gray-500 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
        >
          {loading ? "Loading..." : "Get Stats"}
        </button>
      </form>

      <div className="w-full max-w-2xl mt-6">
        {error ? (
          <div className="bg-gray-800 p-3 rounded-xl">
            <p className="text-gray-400 text-sm">{error}</p>
          </div>
        ) : clicked === null ? (
          // no response yet (initial state) — don't show "Not Found"
          <div className="bg-gray-800 p-3 rounded-xl">
            <p className="text-gray-400 text-sm">Enter a short URL and click "Get Stats".</p>
          </div>
        ) : (
          // clicked is a number (0 or more)
          <div className="bg-gray-900 border border-gray-700 p-5 rounded-2xl shadow-lg">
            <h3 className="text-lg font-semibold text-white mb-2">🔗 Shortened URL Details</h3>

            <div className="bg-gray-800 p-3 rounded-xl">
              <p className="text-gray-400 text-sm">Total Clicks:</p>
              <p className="text-green-400 font-bold text-xl">{clicked}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Stats;
