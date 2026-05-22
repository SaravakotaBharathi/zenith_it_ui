import '../styles/globals.css';
import '../components/contact-form/contact-form.css';
import '../components/featured-company/featured-company.css';
import '../components/freelancer-card/freelancer-card.css';
import '../components/header/header.css';
import '../components/internship-card/internship-card.css';
import '../components/job-card/job-card.css';
import '../components/service-card/service-card.css';
import '../components/footer/footer.css';
import '../components/collaborated-companies/collaborated-companies.css';
import Footer from '../components/footer/footer';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Footer />
    </>
  );
}

export default MyApp;
