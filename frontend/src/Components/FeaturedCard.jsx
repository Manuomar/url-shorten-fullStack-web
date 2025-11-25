import React from 'react'

function HomeCard() {
     const feature = [
            {id:1, title: "⚡ Lightning Fast", description: "Generate short URLs instantly in one click." },
            {id:2, title: "🔒 Secure", description: "Your links are encrypted and safe to share." },
            {id:3, title: "📊 Track Clicks", description: "Know how many people visited your link."}
    ]
  return (
    <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full text-center">
      
        {feature.map((item)=>(
            <div className="bg-gray-900 p-6 rounded-2xl shadow" key={item.id}>
          <h3 className="text-xl font-semibold">{item.title}</h3>
          <p className="text-gray-400 mt-2">
            {item.description}
          </p>
        </div>
           ))}
    </div>
  )
}

export default HomeCard
