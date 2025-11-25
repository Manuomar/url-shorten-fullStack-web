import React, { useState } from "react";
import HomeCard from "../Components/FeaturedCard.jsx";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";
function Home() {
   const navigate = useNavigate()
  const [url, setUrl] = useState("");
  const [shortenedUrl, setShortenedUrl] = useState("");
  const [loading,setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try{
       setLoading(true);
const a = localStorage.getItem("token")
if(!a) return navigate('/login');
      const res = await axios.post("api/url/create",{url})
    console.log("URL to shorten:", res.data.shortUrl);
    setShortenedUrl(res.data.shortUrl);
  setUrl("");
  }catch(err){
    console.log(err)
  }finally{
    setLoading(false);
  }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-[#212121] text-white">
      
      {/* Hero Section */}
      <h1 className="text-4xl md:text-5xl font-bold text-white text-center">
        Shorten Your Long URLs in Seconds
      </h1>

      <p className="text-gray-400 mt-3 text-center max-w-xl">
        Paste your long URL below and turn it into a clean, shareable link.  
        Fast • Free • Reliable
      </p>

      {/* Input Box Section */}
      <form 
        onSubmit={handleSubmit} 
        className="w-full max-w-2xl mt-8 flex flex-col md:flex-row gap-3"
      >
        <input 
          type="text"
          placeholder="Enter your long URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border  shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <button 
        disabled={loading}
          type="submit"
          // className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md font-semibold transition"
         className={`px-6 py-3 rounded-xl shadow-md font-semibold transition text-white
    ${loading ? "bg-gray-500 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}
  `}
        >
          {loading?"Loding...":"Shorten"}
        </button>
        
      </form>
      {/* your shorten url is  */}
      {shortenedUrl && (
        <div className="mt-6 bg-gray-800 px-4 py-3 rounded-xl w-full max-w-2xl text-center">
          <p className="text-green-400 font-medium">Shortened URL:</p>
          
          <a 
            href={shortenedUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-blue-400 underline break-all"
          >
            {shortenedUrl}
          </a>
        </div>
      )}
        
      {/* Features Section */}
        <HomeCard />
      

    </div>
  );
}

export default Home;

