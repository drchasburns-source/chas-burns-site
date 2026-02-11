import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  imageUrl?: string;
  link?: string;
}

export function ProjectCard({ title, category, description, imageUrl, link }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="group overflow-hidden border border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors duration-300">
        <div className="relative aspect-video overflow-hidden">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0 grayscale"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <span className="font-mono text-muted-foreground">NO_SIGNAL</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80" />
          <div className="absolute bottom-4 left-4">
            <Badge variant="outline" className="mb-2 bg-background/50 backdrop-blur-md border-primary/30 text-primary font-mono text-xs">
              {category}
            </Badge>
          </div>
        </div>
        <CardContent className="p-6">
          <h3 className="text-xl font-bold font-mono mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            {description}
          </p>
          <div className="flex items-center text-xs font-mono text-primary/70 group-hover:text-primary transition-colors">
            <span className="mr-2">INITIALIZE_PROTOCOL</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
