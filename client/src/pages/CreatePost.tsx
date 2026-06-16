import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import RichTextEditor from '../components/Editor/RichTextEditor';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would dispatch to Zustand or call Axios directly
    console.log('Publishing:', { title, content });
    
    // Simulate API call
    setTimeout(() => {
      navigate('/feed');
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto mt-10"
    >
      <h2 className="text-3xl font-bold mb-8">Create New Post</h2>
      <form onSubmit={handlePublish} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2 opacity-80">
            Post Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary transition-colors"
            placeholder="Enter an engaging title..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 opacity-80">
            Content
          </label>
          <RichTextEditor content={content} onChange={setContent} />
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <button 
            type="button"
            className="px-6 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button 
            type="submit"
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 shadow-lg transition-colors font-medium"
          >
            Publish Post
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default CreatePost;
