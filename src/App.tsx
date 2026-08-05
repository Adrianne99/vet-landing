import Nav from "./features/landing/components/Nav";
import Hero from "./features/landing/sections/Hero";
import Services from "./features/landing/sections/Services";
import Clinics from "./features/landing/sections/Clinics";
import Mating from "./features/landing/sections/Mating";
import Records from "./features/landing/sections/Records";
import Testimonials from "./features/landing/sections/Testimonials";
import FinalCTA from "./features/landing/sections/FinalCTA";
import Footer from "./features/landing/sections/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Nav />
      <main className="bg-muted">
        <Hero />
        <Services />
        <Clinics />
        <Mating />
        <Records />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
