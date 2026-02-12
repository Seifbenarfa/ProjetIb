import { Gamepad2, Briefcase, Video, Shield, Settings, BookOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: Shield,
    title: 'Analyse Personnalisée',
    description: 'Entrez vos spécifications PC et recevez des recommandations adaptées à votre configuration exacte.',
    gradient: 'from-primary to-cyan-400'
  },
  {
    icon: Gamepad2,
    title: 'Profil Gaming',
    description: 'Optimisations ciblées pour maximiser vos FPS et réduire la latence dans vos jeux préférés.',
    gradient: 'from-green-400 to-emerald-500'
  },
  {
    icon: Briefcase,
    title: 'Profil Travail',
    description: 'Améliorez le multitâche, la réactivité et la stabilité pour vos applications professionnelles.',
    gradient: 'from-blue-400 to-indigo-500'
  },
  {
    icon: Video,
    title: 'Profil Streaming',
    description: 'Configurez l\'encodage optimal et équilibrez performance jeu et qualité de stream.',
    gradient: 'from-accent to-pink-500'
  },
  {
    icon: Settings,
    title: '3 Niveaux d\'Optimisation',
    description: 'Des ajustements simples aux tweaks avancés, choisissez votre niveau de confort.',
    gradient: 'from-orange-400 to-red-500'
  },
  {
    icon: BookOpen,
    title: 'Guide Intégré',
    description: 'Apprenez à identifier vos composants avec nos tutoriels étape par étape.',
    gradient: 'from-yellow-400 to-orange-500'
  }
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Fonctionnalités</span> Principales
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tout ce dont vous avez besoin pour optimiser votre PC, quel que soit votre niveau technique.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={feature.title} 
              variant="interactive"
              className="group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-background" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
