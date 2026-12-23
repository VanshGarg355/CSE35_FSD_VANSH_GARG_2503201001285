import SearchBar from './SearchBar.jsx';

export default function Header({ query, onSearch, count, onCart }) {
  return (
    <header>
      <h1>Basket Shop</h1>
      <SearchBar value={query} onChange={onSearch} />
      <button className="primary" onClick={onCart}>Cart ({count})</button>
    </header>
  );
}
