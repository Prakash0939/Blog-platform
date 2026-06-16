import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';

const PostDetail = () => {
  const { slug } = useParams();

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto mt-10"
    >
      <header className="mb-10 border-b border-white/10 pb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{slug ? slug.replace(/-/g, ' ') : 'Sample Post'}</h1>
        <div className="flex justify-center items-center gap-6 opacity-70">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
              A
            </div>
            <span>Author Name</span>
          </div>
          <span>Oct 24, 2026</span>
          <span>5 min read</span>
        </div>
      </header>
      
      <div className="prose prose-lg dark:prose-invert mx-auto">
        <p>This is where the rich text content from TipTap will be displayed. The backend returns raw HTML which we inject carefully, or we render a TipTap read-only viewer.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      </div>

      <div className="mt-16 pt-8 border-t border-white/10">
        <h3 className="text-2xl font-bold mb-6">Comments</h3>
        <div className="glass p-6 rounded-xl mb-6">
          <textarea 
            className="w-full bg-transparent border border-white/20 rounded-lg p-4 focus:outline-none focus:border-primary resize-none"
            rows={3}
            placeholder="Add a comment..."
          ></textarea>
          <div className="flex justify-end mt-4">
            <button className="px-6 py-2 bg-primary rounded-lg text-white font-medium hover:bg-blue-600 transition-colors">
              Post Comment
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default PostDetail;
