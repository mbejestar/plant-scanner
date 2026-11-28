import React, { useState, useEffect } from 'react';
import { 
  Users, 
  MessageSquare, 
  ThumbsUp, 
  PlusCircle, 
  Share2, 
  MapPin, 
  Tag, 
  CheckCircle, 
  Send, 
  Sparkles,
  Lightbulb,
  X,
  Search
} from 'lucide-react';
import { SouthAfricanProvince, CommunityPost, UserProfile, AppLanguage } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface CommunityFeedProps {
  currentProvince: SouthAfricanProvince;
  language: AppLanguage;
  currentUser?: UserProfile | null;
}

export const CommunityFeed: React.FC<CommunityFeedProps> = ({ currentProvince, language, currentUser }) => {
  const t = TRANSLATIONS[language];
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  const [author, setAuthor] = useState(currentUser?.fullName || '');
  const [location, setLocation] = useState<string>(currentProvince === 'All South Africa' ? 'Limpopo' : currentProvince);
  const [category, setCategory] = useState('Crop Management');
  const [cropOrAnimal, setCropOrAnimal] = useState('');
  const [content, setContent] = useState('');
  const [tipInput, setTipInput] = useState('');
  const [tipsList, setTipsList] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Comment input per post
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      setAuthor(currentUser.fullName);
      setLocation(currentUser.province);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/community-feed');
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      const res = await fetch(`/api/community-feed/${postId}/like`, { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setPosts((prev) =>
          prev.map((p) => (p.id === postId ? { ...p, likes: data.likes } : p))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (postId: string) => {
    const text = commentInputs[postId]?.trim();
    if (!text) return;

    try {
      const res = await fetch(`/api/community-feed/${postId}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: author || 'Local Grower',
          text,
        }),
      });

      if (res.ok) {
        const newComment = await res.json();
        setPosts((prev) =>
          prev.map((p) =>
            p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p
          )
        );
        setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddTip = () => {
    if (tipInput.trim() && !tipsList.includes(tipInput.trim())) {
      setTipsList([...tipsList, tipInput.trim()]);
      setTipInput('');
    }
  };

  const handleRemoveTip = (index: number) => {
    setTipsList(tipsList.filter((_, i) => i !== index));
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/community-feed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: author.trim() || 'Local Grower',
          location: location.trim() || 'South Africa',
          category,
          cropOrAnimal: cropOrAnimal.trim() || 'Garden & Small Plot',
          content: content.trim(),
          tips: tipsList,
        }),
      });

      if (res.ok) {
        const created = await res.json();
        setPosts([created, ...posts]);
        // Reset form
        setContent('');
        setCropOrAnimal('');
        setTipsList([]);
        setIsCreatingPost(false);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredPosts = posts.filter((p) => {
    const matchesCat = activeCategory === 'All' || p.category.toLowerCase().includes(activeCategory.toLowerCase());
    const matchesQuery = 
      p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.cropOrAnimal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-stone-900 text-white p-5 rounded-2xl border border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              {t.community.networkTag}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {t.community.bannerTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-xl">
            {t.community.bannerDesc}
          </p>
        </div>

        <button
          onClick={() => setIsCreatingPost(!isCreatingPost)}
          className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs transition-colors shrink-0 cursor-pointer"
        >
          {isCreatingPost ? <X className="w-4 h-4" /> : <PlusCircle className="w-4 h-4" />}
          <span>{isCreatingPost ? t.community.cancelBtn : t.community.shareBtn}</span>
        </button>
      </div>

      {/* Post Creation Modal / Box */}
      {isCreatingPost && (
        <form onSubmit={handleCreatePost} className="bg-white p-5 rounded-2xl border border-emerald-600 shadow-md space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-700" />
              <h3 className="text-sm font-bold text-stone-900">
                Share Field Experience or Practical Tip
              </h3>
            </div>
            <span className="text-xs text-stone-500">Visible to all SA growers</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Your Name / Garden or Plot</label>
              <input
                type="text"
                placeholder="e.g. Lindiwe / Backyard Veg Garden"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Location / Province</label>
              <input
                type="text"
                placeholder="e.g. Standerton, Mpumalanga"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
              >
                <option value="Crop Management">Crop & Garden Care</option>
                <option value="Livestock Care">Livestock & Poultry</option>
                <option value="Pest Scouting">Pest Scouting</option>
                <option value="Water & Soil">Water & Soil Conservation</option>
                <option value="Grower Question">Grower Question</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Plant, Garden Crop, or Animal Involved
            </label>
            <input
              type="text"
              placeholder="e.g. Tomatoes, Spinach Bed, White Maize, Backyard Chickens..."
              value={cropOrAnimal}
              onChange={(e) => setCropOrAnimal(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Your Experience, Sighting or Advice
            </label>
            <textarea
              rows={3}
              required
              placeholder="Share what worked in your garden or field, what symptom you spotted, or ask fellow growers..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700 resize-none"
            />
          </div>

          {/* Quick tips list */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">
              Key Actionable Tips (Optional bullet points)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. Apply mulch 5cm deep around drip pipes..."
                value={tipInput}
                onChange={(e) => setTipInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTip();
                  }
                }}
                className="flex-1 px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
              <button
                type="button"
                onClick={handleAddTip}
                className="px-3.5 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-xl text-xs font-semibold"
              >
                Add Tip
              </button>
            </div>

            {tipsList.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {tipsList.map((tip, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-lg text-xs"
                  >
                    <span>{tip}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTip(idx)}
                      className="text-emerald-700 hover:text-red-700 ml-1"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-stone-100">
              <button
              type="button"
              onClick={() => setIsCreatingPost(false)}
              className="px-4 py-2 text-xs font-semibold text-stone-600 hover:text-stone-900 rounded-xl"
            >
              {t.community.cancelBtn}
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !content.trim()}
              className="px-5 py-2 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? '...' : t.community.publishBtn}</span>
            </button>
          </div>
        </form>
      )}

      {/* Toolbar: Category filter & search */}
      <div className="bg-white p-4 rounded-xl border border-stone-200 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {['All', 'Crop', 'Livestock', 'Water & Soil', 'Pest'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat === 'All' ? t.community.allPosts : cat}
            </button>
          ))}
        </div>

        <div className="relative min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t.community.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700 text-xs"
          />
        </div>
      </div>

      {/* Community Feed Stream */}
      <div className="space-y-4">
        {filteredPosts.map((post) => {
          const isCommentOpen = activeCommentPostId === post.id;

          return (
            <div
              key={post.id}
              className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-4"
            >
              {/* Author & Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-900 text-sm">{post.author}</span>
                    {post.verifiedTag && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold border border-emerald-200">
                        {post.verifiedTag}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-stone-500 mt-0.5">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-stone-400" />
                      {post.location}
                    </span>
                    <span>·</span>
                    <span>{post.cropOrAnimal}</span>
                    <span>·</span>
                    <span>{post.timestamp}</span>
                  </div>
                </div>

                <span className="text-xs font-semibold px-2.5 py-1 bg-stone-100 text-stone-700 rounded-lg">
                  {post.category}
                </span>
              </div>

              {/* Post Content */}
              <p className="text-xs sm:text-sm text-stone-800 leading-relaxed">
                {post.content}
              </p>

              {/* Actionable Tips Callout */}
              {post.tips && post.tips.length > 0 && (
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-stone-800">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                    <span>Farmer Takeaway Tips:</span>
                  </div>
                  <ul className="space-y-1 text-xs text-stone-600">
                    {post.tips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-emerald-700 font-bold">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Social Bar: Like, Comment count */}
              <div className="flex items-center justify-between border-t border-stone-100 pt-3 text-xs">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-1.5 text-stone-600 hover:text-emerald-800 font-medium transition-colors"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{t.community.helpful} ({post.likes})</span>
                  </button>

                  <button
                    onClick={() =>
                      setActiveCommentPostId(isCommentOpen ? null : post.id)
                    }
                    className="flex items-center gap-1.5 text-stone-600 hover:text-emerald-800 font-medium transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{t.community.comments} ({post.comments?.length || 0})</span>
                  </button>
                </div>

                <span className="text-[11px] text-stone-400">Peer verified tip</span>
              </div>

              {/* Comments Section */}
              {isCommentOpen && (
                <div className="border-t border-stone-100 pt-3 space-y-3 bg-stone-50/50 -mx-5 -mb-5 p-5 rounded-b-2xl">
                  {post.comments && post.comments.length > 0 ? (
                    <div className="space-y-2">
                      {post.comments.map((comment) => (
                        <div
                          key={comment.id}
                          className="p-2.5 bg-white rounded-xl border border-stone-200 text-xs"
                        >
                          <div className="flex items-center justify-between text-[11px] text-stone-500 mb-1">
                            <span className="font-bold text-stone-900">{comment.author}</span>
                            <span>{comment.timestamp}</span>
                          </div>
                          <p className="text-stone-700">{comment.text}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-stone-500 italic">
                      No comments yet. Share your thoughts or answer this farmer.
                    </p>
                  )}

                  {/* Add Comment Input */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder={t.community.replyPlaceholder}
                      value={commentInputs[post.id] || ''}
                      onChange={(e) =>
                        setCommentInputs({ ...commentInputs, [post.id]: e.target.value })
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddComment(post.id);
                        }
                      }}
                      className="flex-1 px-3 py-1.5 text-xs bg-white border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                    <button
                      onClick={() => handleAddComment(post.id)}
                      className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold"
                    >
                      {t.community.reply}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredPosts.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-stone-200 text-stone-500 text-xs sm:text-sm">
            No community posts found matching your search. Be the first to share an experience!
          </div>
        )}
      </div>
    </div>
  );
};
