import { useState } from 'react';

function CommentModal({ film, comments, onSaveComment, onClose }) {
  const [commentText, setCommentText] = useState('');
  const [rate, setRate] = useState('5');

  if (!film) return null;

  const filmComments = comments[film.imdbID] || [];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (commentText.trim() === '') return;

    onSaveComment(film.imdbID, {
      id: Date.now(),
      text: commentText,
      rate: rate
    });

    setCommentText('');
    setRate('5');
  };

  return (
    <div
      className="modal show d-block"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}
      onClick={onClose}
    >
      <div className="modal-dialog modal-dialog-centered text-dark" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title fw-bold">Comments - {film.Title}</h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>

          <div className="modal-body">
            {filmComments.length === 0 ? (
              <p className="text-muted small">No comments yet.</p>
            ) : (
              <ul className="list-group mb-3">
                {filmComments.map((c) => (
                  <li key={c.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <span>{c.text}</span>
                    <span className="badge bg-dark">{c.rate}/5</span>
                  </li>
                ))}
              </ul>
            )}

            <form onSubmit={handleFormSubmit}>
              <label className="form-label small fw-semibold mb-1">Add a comment</label>
              <div className="mb-2 d-flex gap-3">
                {['1', '2', '3', '4', '5'].map((val) => (
                  <div className="form-check form-check-inline m-0" key={val}>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="rate"
                      id={`r-${val}`}
                      value={val}
                      checked={rate === val}
                      onChange={(e) => setRate(e.target.value)}
                    />
                    <label className="form-check-label small" htmlFor={`r-${val}`}>
                      {val}
                    </label>
                  </div>
                ))}
              </div>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />

              <button type="submit" className="btn btn-primary btn-sm px-3">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommentModal;
