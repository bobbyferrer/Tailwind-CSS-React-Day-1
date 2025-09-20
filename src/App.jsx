// 1. Import all components
// import Header from "./components/Header";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import UtilityDemo from "./components/UtilityDemo";
import ProfileCard from "./components/ProfileCard";

export default function App() {
  return (
    // 2. Wrap in a container with bg + min height
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      {/* 3. Header at the top */}
      {/* <Header /> */}
      {/* 4. Hero section */}
      <Hero />
      {/* 5. Skills/Projects section */}

      <Skills />

      <UtilityDemo />
      <ProfileCard />
      <Contact />
      <Footer />
    </div>
  );
}
