import { Hero } from "./Hero";
import { TeamSelector } from "./TeamSelector";
import { FullRoster } from "./FullRoster";
import { Podcast } from "./Podcast";
import { CTA } from "./CTA";
import Seo from "../../components/Seo";
// TREASURE HUNT DISABLED: import TreasureHuntDiamond from "../../components/TreasureHuntDiamond";

export const Team = () => {
  return (
    <div className="min-h-screen bg-brand-dark selection:bg-brand-pink selection:text-white">
      <Seo
        title="Meet the SocialBureau Team | Kochi Marketing Agency"
        description="Meet the SocialBureau team in Kochi, Kerala — marketers, developers, and strategists behind API marketing, performance campaigns, and digital products."
        canonicalUrl="https://www.socialbureau.in/team"
        url="https://www.socialbureau.in/team"
      />
      <main>
        <h1 className="sr-only">Meet the SocialBureau Team</h1>
        <Hero />
        <TeamSelector />
        <FullRoster />
        {/* TREASURE HUNT DISABLED
        <TreasureHuntDiamond 
          stepRequired={2} 
          clueText="Head to our Partnership page. Seek the partner whose name begins with the letters 'R' and ends with 'T' to uncover the next hint."
        />
        */}
        <Podcast />
        <CTA />
        
      </main>
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-brand-purple/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-brand-pink/5 blur-[150px] rounded-full" />
        
        {/* Subtle grid line effect */}
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '100px 100px' }} 
        />
      </div>
    </div>
  );
};
