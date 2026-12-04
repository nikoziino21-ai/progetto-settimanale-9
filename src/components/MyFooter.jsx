function MyFooter() {
  return (
    <footer className="container py-5 mt-5" style={{ maxWidth: '900px', color: '#808080' }}>
      <div className="d-flex gap-4 fs-4 mb-3">
        <i className="bi bi-facebook" />
        <i className="bi bi-instagram" />
        <i className="bi bi-twitter-x" />
        <i className="bi bi-youtube" />
      </div>

      <div className="row row-cols-2 row-cols-sm-4 g-2 mb-3">
        <div className="col"><a className="footer-link" href="#top">Audio and Subtitles</a></div>
        <div className="col"><a className="footer-link" href="#top">Audio Description</a></div>
        <div className="col"><a className="footer-link" href="#top">Help Center</a></div>
        <div className="col"><a className="footer-link" href="#top">Gift Cards</a></div>
        <div className="col"><a className="footer-link" href="#top">Media Center</a></div>
        <div className="col"><a className="footer-link" href="#top">Investor Relations</a></div>
        <div className="col"><a className="footer-link" href="#top">Jobs</a></div>
        <div className="col"><a className="footer-link" href="#top">Terms of Use</a></div>
        <div className="col"><a className="footer-link" href="#top">Privacy</a></div>
        <div className="col"><a className="footer-link" href="#top">Legal Notices</a></div>
        <div className="col"><a className="footer-link" href="#top">Cookie Preferences</a></div>
        <div className="col"><a className="footer-link" href="#top">Corporate Information</a></div>
        <div className="col"><a className="footer-link" href="#top">Contact us</a></div>
      </div>

      <button
        type="button"
        className="btn btn-outline-secondary btn-sm rounded-0 mb-3"
        style={{ fontSize: '0.75rem' }}
      >
        Service Code
      </button>

      <p className="mb-0" style={{ fontSize: '0.75rem' }}>
        © 1997-2026 Netflix, Inc.
      </p>
    </footer>
  );
}

export default MyFooter;
