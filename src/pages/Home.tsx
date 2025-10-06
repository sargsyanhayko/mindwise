import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { ProjectO } from '../components/ProjectO';
import Products from '../components/Products';
// import { Team } from '../components/Team';
import Partners from '../components/partners';

export const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <ProjectO />
      <Products />
      <Partners />
    </div>
  );
};
