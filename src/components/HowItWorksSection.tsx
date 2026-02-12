import { Search, FileText, Sparkles, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Identifiez vos composants',
    description: 'Utilisez notre guide pour trouver facilement votre CPU, GPU et RAM via le Gestionnaire des tâches.'
  },
  {
    icon: FileText,
    step: '02',
    title: 'Remplissez le formulaire',
    description: 'Saisissez vos spécifications dans notre formulaire simplifié et choisissez votre profil d\'utilisation.'
  },
  {
    icon: Sparkles,
    step: '03',
    title: 'Recevez vos recommandations',
    description: 'Obtenez des optimisations personnalisées organisées par niveau de difficulté.'
  },
  {
    icon: CheckCircle,
    step: '04',
    title: 'Appliquez et profitez',
    description: 'Suivez les étapes détaillées pour chaque optimisation et constatez l\'amélioration.'
  }
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Comment <span className="gradient-text">ça marche</span> ?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Quatre étapes simples pour optimiser votre PC, même sans connaissances techniques.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div 
                key={step.step} 
                className="relative group animate-slide-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Step Number */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-secondary border border-primary/20 flex items-center justify-center group-hover:border-primary/50 transition-colors duration-300">
                      <step.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                      <span className="font-display text-xs font-bold text-primary-foreground">{step.step}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="font-display text-lg font-semibold mb-2 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
