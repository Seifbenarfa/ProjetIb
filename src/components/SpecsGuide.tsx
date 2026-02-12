import { Monitor, Cpu, HardDrive, MemoryStick, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const guides = [
  {
    icon: Cpu,
    title: 'Trouver votre CPU',
    steps: [
      'Appuyez sur Ctrl + Shift + Esc pour ouvrir le Gestionnaire des tâches',
      'Cliquez sur l\'onglet "Performance"',
      'Sélectionnez "Processeur" dans le menu de gauche',
      'Le nom de votre CPU apparaît en haut à droite'
    ]
  },
  {
    icon: Monitor,
    title: 'Trouver votre GPU',
    steps: [
      'Dans le Gestionnaire des tâches, onglet "Performance"',
      'Sélectionnez "GPU 0" (ou "GPU 1" si vous en avez plusieurs)',
      'Le nom de votre carte graphique apparaît en haut à droite',
      'Si vous ne voyez qu\'un seul GPU marqué "Intel" ou "AMD Radeon Graphics", vous avez un GPU intégré'
    ]
  },
  {
    icon: MemoryStick,
    title: 'Trouver votre RAM',
    steps: [
      'Dans le Gestionnaire des tâches, onglet "Performance"',
      'Sélectionnez "Mémoire"',
      'La quantité totale est affichée en haut (ex: 16.0 Go)',
      'La vitesse apparaît en bas (ex: 3200 MHz)'
    ]
  },
  {
    icon: HardDrive,
    title: 'Type de stockage',
    steps: [
      'Dans le Gestionnaire des tâches, onglet "Performance"',
      'Sélectionnez votre disque principal',
      'Le type (SSD ou HDD) est généralement indiqué dans le nom',
      'Un NVMe sera affiché comme "NVMe" ou avec une marque spécifique'
    ]
  }
];

const SpecsGuide = () => {
  return (
    <section id="guide" className="py-24 bg-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Guide pour trouver <span className="gradient-text">vos specs</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ne connaissez-vous pas vos composants ? Suivez ces guides simples pour les identifier.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {guides.map((guide, index) => (
            <Card 
              key={guide.title} 
              variant="glow"
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <guide.icon className="w-5 h-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{guide.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  {guide.steps.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs font-semibold text-primary">
                        {stepIndex + 1}
                      </span>
                      <span className="text-sm text-muted-foreground leading-relaxed">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecsGuide;
