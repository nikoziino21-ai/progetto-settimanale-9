import { useState } from 'react';
import MyNavbar from './components/MyNavbar';
import MovieRow from './components/MovieRow';
import CommentModal from './components/CommentModal';
import MyFooter from './components/MyFooter';

function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedFilm, setSelectedFilm] = useState(null);
  const [comments, setComments] = useState({});

  const saveComment = (imdbID, newComment) => {
    setComments({
      ...comments,
      [imdbID]: [...(comments[imdbID] || []), newComment]
    });
  };

  const rowsByCategory = {
    All: [
      { title: 'Harry Potter', query: 'Harry Potter' },
      { title: 'Lord of the Rings', query: 'Lord of the Rings' },
      { title: 'Star Wars', query: 'Star Wars' },
      { title: 'Pirates of the Caribbean', query: 'Pirates of the Caribbean' }
    ],
    Action: [
      { title: 'John Wick', query: 'John Wick' },
      { title: 'Mission Impossible', query: 'Mission Impossible' },
      { title: 'Fast & Furious', query: 'Fast' },
      { title: 'James Bond', query: 'James Bond' }
    ],
    Fantasy: [
      { title: 'Harry Potter', query: 'Harry Potter' },
      { title: 'Lord of the Rings', query: 'Lord of the Rings' },
      { title: 'The Hobbit', query: 'Hobbit' },
      { title: 'Pirates of the Caribbean', query: 'Pirates of the Caribbean' }
    ],
    'Sci-Fi': [
      { title: 'Star Wars', query: 'Star Wars' },
      { title: 'Matrix', query: 'Matrix' },
      { title: 'Star Trek', query: 'Star Trek' },
      { title: 'Jurassic Park', query: 'Jurassic' }
    ]
  };

  const currentRows = rowsByCategory[category] || rowsByCategory.All;

  return (
    <div id="top" className="min-vh-100 d-flex flex-column">
      <MyNavbar search={search} setSearch={setSearch} />

      <main className="flex-grow-1 pt-3" id="galleries">
        <div className="d-flex align-items-center justify-content-between px-4 mb-4">
          <div className="d-flex align-items-center gap-3">
            <h2 className="h3 fw-bold mb-0">TV Shows</h2>
            <div className="dropdown">
              <button
                className="btn btn-dark btn-sm border border-secondary rounded-0 dropdown-toggle px-3"
                style={{ backgroundColor: '#000' }}
                type="button"
                data-bs-toggle="dropdown"
              >
                {category === 'All' ? 'Genres' : category}
              </button>
              <ul className="dropdown-menu dropdown-menu-dark rounded-0">
                <li>
                  <button className="dropdown-item" onClick={() => setCategory('All')}>
                    All
                  </button>
                </li>
                <li>
                  <button className="dropdown-item" onClick={() => setCategory('Action')}>
                    Action
                  </button>
                </li>
                <li>
                  <button className="dropdown-item" onClick={() => setCategory('Fantasy')}>
                    Fantasy
                  </button>
                </li>
                <li>
                  <button className="dropdown-item" onClick={() => setCategory('Sci-Fi')}>
                    Sci-Fi
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="d-none d-sm-flex gap-2 text-secondary">
            <i className="bi bi-text-left border px-2 py-1" />
            <i className="bi bi-grid border px-2 py-1" />
          </div>
        </div>

        {search.trim() !== '' ? (
          <MovieRow
            title={`Results for "${search}"`}
            query={search.trim()}
            onSelectFilm={setSelectedFilm}
          />
        ) : (
          currentRows.map((row) => (
            <MovieRow
              key={row.title}
              title={row.title}
              query={row.query}
              onSelectFilm={setSelectedFilm}
            />
          ))
        )}
      </main>

      <MyFooter />

      <CommentModal
        film={selectedFilm}
        comments={comments}
        onSaveComment={saveComment}
        onClose={() => setSelectedFilm(null)}
      />
    </div>
  );
}

export default App;
