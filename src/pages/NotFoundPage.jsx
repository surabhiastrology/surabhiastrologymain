import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const NotFoundPage = () => (
  <>
    <Header />
    <main className="container py-5 text-center">
      <h1>Page not found</h1>
      <p>The page may have moved or the address may be incorrect.</p>
      <Link to="/" className="btn btn-primary">Return to home</Link>
    </main>
    <Footer />
  </>
);

export default NotFoundPage;
