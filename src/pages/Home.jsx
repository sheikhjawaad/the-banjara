import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import FeaturedProducts from "../components/FeaturedProducts";
import StatesSection from "../components/StatesSection";
import JoinCommunity from "../components/JoinCommunity";
export default function Home() {
  return (
    <main className="pt-16">
      <Hero />
      <AboutSection />
      <FeaturedProducts />
         <StatesSection limit={4}/>
               <JoinCommunity />

    </main>
  );
}
