import Navbar from './Navbar';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-amber-100/60 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Navbar />
      </div>
    </header>
  );
};

export default Header;
