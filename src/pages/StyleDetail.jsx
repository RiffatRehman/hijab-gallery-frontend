import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export default function StyleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [style, setStyle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [comment, setComment] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);

  // 🌍 Direct Backend Base URL
  const baseURL = 'https://hijab-gallery-backend.vercel.app';

  // Data Fetching Function
  const fetchStyleDetails = async () => {
    try {
      const { data } = await axios.get(`${baseURL}/api/styles/${id}`);
      setStyle(data);
    } catch (err) {
      console.error("Error fetching detail:", err);
      setError(err.response?.data?.message || 'Failed to load details');
    } finally {
      const { data } = await axios.get(`${baseURL}/api/styles/${id}`);
      setStyle(data);
    } catch (err) {
      console.error("Error fetching detail:", err);
      setError(err.response?.data?.message || 'Failed to load details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchStyleDetails();
    }
  }, [id]);

  // Review Submit Logic
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setSubmitLoading(true);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      // 🎯 FIXED URL: StyleRoutes ke exact standard match ke mutabiq
      await axios.post(
        `${baseURL}/api/styles/${id}/reviews`,
        { comment },
        config
      );

      setComment('');
      await fetchStyleDetails(); 
      window.location.reload(); 
      
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add review');
    } finally {
      setSubmitLoading(false);
    }
  };

  // Review Delete Logic
  const handleReviewDelete = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      // 🎯 FIXED URL: StyleRoutes ke matching parameters
      await axios.delete(
        `${baseURL}/api/styles/${id}/reviews/${reviewId}`,
        config
      );

      await fetchStyleDetails(); 
      window.location.reload();  
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete review');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-purple-600"></div>
      </div>
    );
  }

  if (error || !style) {
    return (
      <div className="mx-auto max-w-md mt-12 rounded-xl bg-red-50 p-4 text-center text-sm text-red-600 border border-red-100">
        ⚠️ {error || 'Style not found'}
      </div>
    );
  }

  return (
    <div className="py-6 max-w-5xl mx-auto space-y-8">
      {/* Back Button */}
      <button 
        onClick={() => navigate('/')}
        className="cursor-pointer text-sm font-semibold text-gray-600 hover:text-purple-600 transition flex items-center gap-2 border-0 bg-transparent"
      >
        ← Back to Gallery
      </button>

      {/* Main Layout */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
        <div className="w-full aspect-square bg-gray-50 rounded-xl overflow-hidden">
          <img 
            src={style.image} 
            alt={style.name} 
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="flex flex-col justify-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-600 bg-purple-50 px-3 py-1 rounded-full w-max">
            Premium Style
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900">
            {style.name}
          </h1>
          <p className="text-gray-600 leading-relaxed">
            {style.description}
          </p>
        </div>
      </div>

      {/* Reviews Base Section */}
      <div className="border-t border-gray-200 pt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Form Column */}
        <div className="md:col-span-1 space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Community Feedback</h2>
          
          {user ? (
            <form onSubmit={handleReviewSubmit} className="space-y-3">
              <textarea
                rows="4"
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your review here..."
                className="w-full p-4 text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 resize-none transition"
              ></textarea>
              <button
                type="submit"
                disabled={submitLoading}
                className="cursor-pointer w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 disabled:opacity-50 transition"
              >
                {submitLoading ? 'Posting...' : 'Post Review'}
              </button>
            </form>
          ) : (
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-center text-sm">
              <p className="text-gray-600 mb-2">Want to write a review?</p>
              <button 
                onClick={() => navigate('/login')}
                className="text-purple-600 font-bold hover:underline bg-transparent border-0 cursor-pointer"
              >
                Please Sign In first →
              </button>
            </div>
          )}
        </div>

        {/* Reviews List Column */}
        <div className="md:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-gray-900">
            Reviews ({style.reviews ? style.reviews.length : 0})
          </h3>

          {!style.reviews || style.reviews.length === 0 ? (
            <p className="text-sm text-gray-400 italic py-4">No reviews yet. Be the first to write one!</p>
          ) : (
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {style.reviews.map((review) => (
                <div 
                  key={review._id} 
                  className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex justify-between items-start"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-800">{review.name || "Anonymous"}</span>
                      <span className="text-xs text-gray-400">
                        {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : "Just now"}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{review.comment}</p>
                  </div>

                  {user && (user._id === review.user || user._id === review.user?._id) && (
                    <button
                      onClick={() => handleReviewDelete(review._id)}
                      className="cursor-pointer text-xs font-semibold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-2.5 py-1 rounded-lg transition border-0"
                    >
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}