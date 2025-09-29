import Logo from '../components/Logo';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-sidebar fixed top-0 left-0 flex min-h-15 w-full items-center justify-between border-b border-gray-200 px-4 py-2 dark:border-gray-800">
      <Logo />

      <ul className="flex items-center">
        <Link to="/"></Link>
        <Link to="/"></Link>
        <Link to="/"></Link>
        <Link to="/"></Link>
      </ul>
    </header>
  );
};

export default Header;
