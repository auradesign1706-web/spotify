import Navbar from './Navbar';

export default function Layout({ children, showPlayer = false }) {
  return (
    <div className={`app-shell${showPlayer ? ' with-player' : ''}`}>
      <Navbar />
      <main className="main-content">{children}</main>
    </div>
  );
}
