import { motion } from 'framer-motion';

const BlogFeed = () => {
  // Placeholder data
  const posts = [
    {
      id: 1,
      title: 'The Future of 3D Web Design',
      excerpt: 'Exploring how WebGL and Three.js are transforming the modern web experience.',
      author: 'Jane Doe',
      date: 'Oct 24, 2026',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'Mastering Zustand for React State',
      excerpt: 'Why Zustand is the perfect alternative to Redux for modern React applications.',
      author: 'John Smith',
      date: 'Oct 22, 2026',
      readTime: '4 min read',
    },
    {
      id: 3,
      title: 'Framer Motion: Advanced Page Transitions',
      excerpt: 'Create buttery smooth page transitions that wow your users.',
      author: 'Alice Johnson',
      date: 'Oct 20, 2026',
      readTime: '7 min read',
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto mt-10"
    >
      <div className="flex justify-between items-end mb-12 border-b border-white/10 pb-6">
        <div>
          <h2 className="text-4xl font-bold">Latest Posts</h2>
          <p className="opacity-70 mt-2">Discover the latest insights from our community.</p>
        </div>
      </div>

      <div className="space-y-8">
        {posts.map((post, index) => (
          <motion.article 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-2xl glass hover:bg-white/10 transition-colors cursor-pointer"
          >
            <h3 className="text-2xl font-bold mb-2">{post.title}</h3>
            <p className="opacity-70 mb-4">{post.excerpt}</p>
            <div className="flex justify-between items-center text-sm opacity-60">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                  {post.author[0]}
                </div>
                <span>{post.author}</span>
              </div>
              <div className="flex gap-4">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
};

export default BlogFeed;
