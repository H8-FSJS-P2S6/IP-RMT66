export default function Home() {
  return (
    <div className="text-center">
      <h1>Welcome to IP Health</h1>
      <p className="lead">Platform konsultasi kesehatan dengan dokter terpercaya</p>
      <a href="/login" className="btn btn-primary me-2">Login</a>
      <a href="/register" className="btn btn-outline-primary">Register</a>
    </div>
  );
}