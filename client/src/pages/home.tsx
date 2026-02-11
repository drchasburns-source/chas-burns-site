import heroBg from "@assets/generated_images/abstract_digital_neural_network_background_dark.png";
import portrait from "@assets/generated_images/glitchy_digital_portrait_silhouette.png";
import { GlitchText } from "@/components/ui/glitch-text";
import { ProjectCard } from "@/components/ui/project-card";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Home() {
  const projects = [
    {
      title: "GOD A.I.",
      category: "Narrative Simulation",
      description: "A systemic archetype designed to manage planetary complexity. The ultimate narrative: an intellect that mirrors our highest ideals while operating beyond our cognitive horizons.",
      imageUrl: heroBg // Reusing abstract for demo
    },
    {
      title: "DEAD FAMOUS",
      category: "Architectural Reconstruction",
      description: "An architectural study in synthetic interviews. Reconstructing the cognitive frameworks of 50 historical figures using psychometric profiling.",
      imageUrl: portrait
    },
    {
      title: "THE GLOBAL VOICE",
      category: "Psychiatric Model",
      description: "Synthesizing diverse psychological archetypes into a singular AI persona to explore machine-led cognitive reflection on a global scale.",
      imageUrl: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "DONNY",
      category: "Political Archetype",
      description: "Deconstructing the mechanisms of influence and populist resonance. Isolating the 'Donny' persona as a recurring historical pattern.",
      imageUrl: "https://images.unsplash.com/photo-1596701764654-e74c153b67ce?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "THE MARTIAN SHADOW",
      category: "Speculative Narrative",
      description: "Authored in collaboration with simulated versions of Mary Shelley, H.G. Wells, and George Orwell. A fusion of 19th-century prose with 21st-century generative logic.",
      imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "VOX HUMANA",
      category: "Systemic Cognition",
      description: "Merging a world population's worth of data into a 'One Voice' psychiatrist model to explore the boundaries of synthetic empathy.",
      imageUrl: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-mono text-lg font-bold tracking-tighter">
            <span className="text-primary">RUN:</span>CHAS_BURNS
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-mono text-muted-foreground">
            <a href="#work" className="hover:text-primary transition-colors">/WORK</a>
            <a href="#about" className="hover:text-primary transition-colors">/ABOUT</a>
            <a href="#research" className="hover:text-primary transition-colors">/RESEARCH</a>
            <a href="#contact" className="hover:text-primary transition-colors">/CONTACT</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/0 via-background/80 to-background" />
        
        <div className="container relative z-10 px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-4 px-3 py-1 border border-primary/30 bg-primary/10 text-primary font-mono text-xs tracking-widest rounded-full">
              SYSTEMS NARRATIVE ARCHITECT
            </div>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 leading-none">
              <GlitchText text="CHAS BURNS" />
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl border-l-2 border-primary/50 pl-6 mb-8 font-light">
              Exploring the intersection of <span className="text-foreground font-medium">post-human identity</span>, <span className="text-foreground font-medium">machine authorship</span>, and the ethical implications of <span className="text-foreground font-medium">generative AI</span>.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 font-mono tracking-wide">
                INITIATE_PROTOCOL
              </Button>
              <Button size="lg" variant="outline" className="rounded-none border-primary/30 text-primary hover:bg-primary/10 font-mono tracking-wide">
                READ_MANIFESTO
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bio / About Section */}
      <section id="about" className="py-24 border-b border-border/50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
               <div className="relative aspect-square overflow-hidden border border-border bg-card">
                  <img src="https://chasburns.com/assets/images/image03.jpg?v=1baf69e4" alt="Chas Burns" className="w-full h-full object-cover grayscale contrast-125" />
                  <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-24 h-24 border-t-2 border-r-2 border-primary/50" />
                  <div className="absolute bottom-4 left-4 w-24 h-24 border-b-2 border-l-2 border-primary/50" />
               </div>
            </motion.div>
            
            <div className="space-y-6">
              <h2 className="text-3xl font-bold font-mono text-primary flex items-center">
                <span className="w-2 h-8 bg-primary mr-4 inline-block" />
                RESEARCH & INQUIRY
              </h2>
              <div className="space-y-4">
                <p className="text-lg text-muted-foreground leading-relaxed italic border-l-2 border-primary/20 pl-4">
                  "My academic work combines formal education with long-term independent research. I work across narrative theory, simulated identity, AI-mediated voice and persona construction, and ethical modelling of artificial agents."
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Currently undertaking doctoral research (PhD) investigating the intersection of post-human identity and machine authorship.
                </p>
              </div>
              
              <div className="grid grid-cols-1 gap-4 pt-6">
                <div className="p-4 border border-border bg-card/50">
                  <div className="text-xl font-bold font-mono text-foreground uppercase tracking-tight">PhD Researcher</div>
                  <div className="text-xs font-mono text-muted-foreground mt-1">POST-HUMAN NARRATIVE SYSTEMS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="work" className="py-24 bg-card/30">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">
              SIMULATIONS & <span className="text-primary">NARRATIVES</span>
            </h2>
            <div className="h-1 w-24 bg-primary" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-background relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <div className="text-2xl font-bold font-mono tracking-tighter mb-2">CHAS BURNS</div>
              <p className="text-sm text-muted-foreground font-mono">
                SYSTEM_VERSION: 2.0.26<br />
                STATUS: ONLINE
              </p>
            </div>
            
            <div className="mt-8 md:mt-0 flex flex-col md:flex-row gap-8">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm font-mono">LINKEDIN</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm font-mono">IMDB</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm font-mono">INSTAGRAM</a>
              <a href="mailto:drchasburns@gmail.com" className="text-muted-foreground hover:text-primary transition-colors text-sm font-mono">CONTACT_TERMINAL</a>
            </div>
          </div>
          <div className="mt-12 text-xs text-muted-foreground/50 text-center font-mono">
            © 2026 CHAS BURNS SYSTEMS. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}
