import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import BlogFeed from './pages/BlogFeed';
import CreatePost from './pages/CreatePost';
import PostDetail from './pages/PostDetail';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="feed" element={<BlogFeed />} />
          <Route path="create" element={<CreatePost />} />
          <Route path="post/:slug" element={<PostDetail />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
