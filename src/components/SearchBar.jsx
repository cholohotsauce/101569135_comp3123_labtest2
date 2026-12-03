import { useEffect, useMemo, useState } from 'react';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter, map } from 'rxjs/operators';

const QUICK_CITIES = ['Toronto', 'Vancouver', 'London', 'Tokyo', 'Mumbai', 'Sydney'];

export default function SearchBar({ onSearch, currentCity }) {
  const [text, setText] = useState('');
  // RxJS subject that receives every keystroke
  const input$ = useMemo(() => new Subject(), []);

  useEffect(() => {
    const sub = input$
      .pipe(
        map((v) => v.trim()),
        filter((v) => v.length > 2),
        debounceTime(800),
        distinctUntilChanged()
      )
      .subscribe((city) => onSearch(city));
    return () => sub.unsubscribe();
  }, [input$, onSearch]);

  const handleChange = (e) => {
    setText(e.target.value);
    input$.next(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) onSearch(text.trim());
  };

  return (
    <div className="search">
      <form onSubmit={handleSubmit} className="search-form">
        <span className="search-icon" aria-hidden>⌕</span>
        <input
          type="text"
          placeholder="Search a city (e.g. Toronto)"
          value={text}
          onChange={handleChange}
          aria-label="City name"
        />
        <button type="submit">Search</button>
      </form>
      <div className="chips">
        {QUICK_CITIES.map((c) => (
          <button
            key={c}
            className={c.toLowerCase() === currentCity?.toLowerCase() ? 'chip active' : 'chip'}
            onClick={() => { setText(c); onSearch(c); }}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
