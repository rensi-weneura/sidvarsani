import About from "@/components/Home/About";
import CtaBanner from "@/components/Home/CtaBanner";
import Hero from "@/components/Home/Hero";
import Projects from "@/components/Home/Projects";
import Services from "@/components/Home/Services";
import Support from "@/components/Home/Support";


export default function Home() {
  return (
   <>
    <main>
      <Hero />
      <About />
      <Services />
        <Support />
      <Projects />
      <CtaBanner />
      
    </main>
   </>
  );
}
