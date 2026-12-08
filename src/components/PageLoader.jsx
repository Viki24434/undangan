export default function PageLoader({ message = 'Memuat halaman\u2026' }) {
  return (
    <div className="page-loader">
      <div className="page-loader__content">
        <img
          className="page-loader__symbol"
          src="/assets/brand/logo-symbol.png"
          alt=""
          width="360"
          height="375"
        />
        <span className="page-loader__brand">Ciptala</span>
        <p role="status">{message}</p>
        <span className="page-loader__activity" aria-hidden="true" />
      </div>
    </div>
  );
}
