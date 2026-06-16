import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-light dark:bg-dark transition-colors duration-300">
      <header className="fixed top-0 w-full z-50 glass px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Platform3D
        </h1>
        <nav>
          <ul className="flex space-x-6">
            <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
            <li><a href="/feed" className="hover:text-primary transition-colors">Feed</a></li>
            <li><a href="/create" className="hover:text-primary transition-colors">Create Post</a></li>
            <li><a href="/login" className="hover:text-primary transition-colors">Login</a></li>
          </ul>
        </nav>
      </header>
      
      <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
        <Outlet />
      </main>
      
      <footer className="text-center py-6 text-sm opacity-60">
        © {new Date().getFullYear()} Platform3D. All rights reserved.
      </footer>
    </div>
  );
};

export default MainLayout;
