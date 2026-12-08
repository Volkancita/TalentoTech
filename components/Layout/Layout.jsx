import Header from './Header';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <div>
      <Header />
      <main style={{ padding: '20px', minHeight: '70vh' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}