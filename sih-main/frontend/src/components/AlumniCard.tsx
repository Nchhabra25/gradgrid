import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Globe, MapPin, Building, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Alumni } from '@/data/mockData';

interface AlumniCardProps {
  alumni: Alumni;
  index?: number;
}

export default function AlumniCard({ alumni, index = 0 }: AlumniCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative glass rounded-2xl p-6 hover-lift border-0 shadow-lg hover:shadow-xl overflow-hidden"
    >
      {/* Star Student Badge */}
      {alumni.isStarStudent && (
        <div className="absolute top-4 right-4 z-10">
          <Badge className="gradient-accent text-white border-0 shadow-lg">
            <Star className="w-3 h-3 mr-1" />
            Star Alumni
          </Badge>
        </div>
      )}

      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 gradient-hero rounded-2xl" />

      <div className="relative z-10">
        {/* Avatar and Basic Info */}
        <div className="flex items-start space-x-4 mb-4">
          <div className="relative">
            <img
              src={alumni.avatar}
              alt={alumni.name}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300"
            />
            {alumni.mentorshipAvailable && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 gradient-secondary rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {alumni.name}
            </h3>
            <p className="text-sm text-muted-foreground mb-1">{alumni.role}</p>
            <div className="flex items-center text-xs text-muted-foreground space-x-2">
              <Building className="w-3 h-3" />
              <span className="truncate">{alumni.company}</span>
            </div>
          </div>
        </div>

        {/* Location and Batch */}
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
          <div className="flex items-center space-x-1">
            <MapPin className="w-3 h-3" />
            <span>{alumni.location}</span>
          </div>
          <span className="font-medium">Batch {alumni.batch}</span>
        </div>

        {/* Skills */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {alumni.skills.slice(0, 3).map((skill) => (
              <Badge 
                key={skill} 
                variant="secondary" 
                className="text-xs py-0.5 px-2 bg-muted/50 hover:bg-muted transition-colors"
              >
                {skill}
              </Badge>
            ))}
            {alumni.skills.length > 3 && (
              <Badge variant="outline" className="text-xs py-0.5 px-2">
                +{alumni.skills.length - 3}
              </Badge>
            )}
          </div>
        </div>

        {/* Contact Links */}
        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0 hover:bg-primary hover:text-primary-foreground transition-colors"
              onClick={() => window.open(`mailto:${alumni.email}`)}
            >
              <Mail className="h-3 w-3" />
            </Button>
            
            {alumni.linkedin && (
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => window.open(alumni.linkedin, '_blank')}
              >
                <Linkedin className="h-3 w-3" />
              </Button>
            )}
            
            {alumni.github && (
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => window.open(alumni.github, '_blank')}
              >
                <Github className="h-3 w-3" />
              </Button>
            )}
            
            {alumni.portfolio && (
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => window.open(alumni.portfolio, '_blank')}
              >
                <Globe className="h-3 w-3" />
              </Button>
            )}
          </div>

          {alumni.mentorshipAvailable && (
            <Badge className="gradient-secondary text-white border-0 text-xs">
              Mentor Available
            </Badge>
          )}
        </div>
      </div>
    </motion.div>
  );
}