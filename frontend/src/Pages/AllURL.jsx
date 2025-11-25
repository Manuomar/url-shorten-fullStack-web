import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AllURL() {
  const [ans, setAns] = useState([]);

  useEffect(() => {
    const fetchAllUrls = async () => {
      try {
        const response = await axios.get(`api/url/getdata`);
        console.log("All URLs:", response.data);

        setAns(response.data.urls);  // ✅ Update state so UI re-renders

      } catch (error) {
        console.error("Error fetching URLs:", error);
      }
    };

    fetchAllUrls();
  }, []);

  return (

      <div className="mt-15 w-full  bg-gray-900 border border-gray-700 p-5 rounded-2xl shadow-lg">

        <h3 className="text-lg font-semibold text-white mb-2">
          🔗 URL Details
        </h3>

        {ans.length === 0 && (
          <p className="text-gray-400 text-center py-4">No URLs found.</p>
        )}

       {ans.map((urlEntry) => (
  <div
    key={urlEntry._id}
    className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-6 shadow-lg hover:shadow-2xl transition-all duration-300"
  >
    {/* Header */}
    <div className="flex justify-between items-center mb-3">
      <p className="text-sm text-gray-400">URL ID: {urlEntry._id}</p>
      <span className="text-xs bg-green-700 text-white px-3 py-1 rounded-full">
        {urlEntry.clicks} clicks
      </span>
    </div>

    {/* Original URL */}
    <div className="mb-4">
      <p className="text-gray-400 text-sm mb-1">Original URL:</p>
      <p className="text-blue-400 underline break-all text-sm font-medium">
        {urlEntry.originalUrl}
      </p>
    </div>

    {/* Short URL */}
    <div className="mb-4">
      <p className="text-gray-400 text-sm mb-1">Short URL:</p>
      <p className="text-blue-300 underline break-all text-sm font-medium">
        {`http://localHost:5000/api/url/${urlEntry.shortUrl}`}
      </p>
    </div>

    {/* Click Stats */}
    <div className="mt-3 p-4 bg-gray-900 rounded-xl border border-gray-700">
      <p className="text-gray-400 text-sm mb-1">Total Clicks:</p>
      <p className="text-green-400 font-bold text-2xl">{urlEntry.clicks}</p>
    </div>
  </div>
))}


      </div>
  
  );
}

export default AllURL;
