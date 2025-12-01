import Head from 'next/head';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Portfolio from '../components/cases/Portfolio';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';

export default function Home() {
  return (
    <>
      <Head>
        <title>MR — Digital Products</title>
        <meta name="description" content="Web products that scale." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" />
      </Head>
      <div className="min-h-screen bg-black antialiased">
        <CustomCursor />
        <Header />
        <main>
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  );
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
}
