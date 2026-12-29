import {About} from './components/About';
import {Adventures} from './components/Adventures';
import {Contact} from './components/Contact';
import {Experience} from './components/Experience';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {Projects} from './components/Projects';
import {Skills} from './components/Skills';
import {useTheme} from './hooks/useTheme';

export default function App() {
  const {theme, toggleTheme} = useTheme();

  return (
    <div className="min-h-screen bg-[#F7F8F6] text-[#161B18] dark:bg-[#0E1110] dark:text-[#F1F4F2]">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#2A5238] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FFFFFF]"
      >
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Adventures />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
