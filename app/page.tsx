import Header from "./components/layout/Header";
import Hero from "./components/sections/Hero";
import Directory from "./components/sections/Directory";
import Footer from "./components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Directory />
      <Footer />
    </main>
  );
}