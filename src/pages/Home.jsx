import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const [styles, setStyles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStyles = async () => {
      try {
        // 🔥 VITE CONNECTION: Live ya local URL dynamic uthayega
        // 🔥 VITE CONNECTION BASE URL
const baseURL = 'https://hijab-gallery-backend.vercel.app';
        
        // 🚨 SUPER FIX: yahan se `${id}` hata diya hai taake saare styles load hon
        const { data } = await axios.get(`${baseURL}/api/styles`);
        
        setStyles(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load hijab styles');
      } finally {
        setLoading(false);
      }
    };

    fetchStyles();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-purple-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-md mt-12 rounded-xl bg-red-50 p-4 text-center text-sm text-red-600 border border-red-100">
        ⚠️ {error}
      </div>
    );
  }

  return (
    <div className="py-6">
      
      {/* Hero Section */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl mb-3">
          Discover Elegant <span className="text-purple-600">Hijab Styles</span>
        </h1>
        <p className="text-lg text-gray-500 font-medium">
          Explore our premium collection, view authentic details, and read community reviews.
        </p>
      </div>

      {/* Grid Condition */}
      {styles.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <span className="text-5xl block mb-4">📦</span>
          <p className="text-gray-500 font-medium">No hijab styles found. Add some from Admin/Postman!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {styles.map((style) => (
            <div 
              key={style._id} 
              className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Image Box */}
              <div className="w-full aspect-square bg-gray-50 overflow-hidden">
                <img
                  src={style.image}
                  alt={style.name}
                  className="w-full h-full object-cover object-center hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content Box */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {style.name}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                    {style.description}
                  </p>
                </div>

                {/* Link to Detail Page */}
                <Link
                  to={`/style/${style._id}`}
                  className="w-full text-center block py-3 px-4 rounded-xl text-sm font-semibold text-purple-600 bg-purple-50 hover:bg-purple-600 hover:text-white transition-all duration-200"
                >
                  View Details & Reviews →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}