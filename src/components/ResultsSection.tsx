import { useState } from 'react';
import { ArrowLeft, AlertTriangle, ChevronDown, ChevronUp, Cpu, Monitor, HardDrive, Settings, Wrench, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PCSpecs, OptimizationLevel, Optimization } from '@/types/pc-specs';
import { getOptimizationsForSpecs } from '@/data/optimizations';

interface ResultsSectionProps {
  specs: PCSpecs;
  onBack: () => void;
}

const levelLabels: Record<OptimizationLevel, { label: string; color: string; description: string }> = {
  basic: { 
    label: 'Basique', 
    color: 'from-green-400 to-emerald-500',
    description: 'Optimisations simples et sans risque'
  },
  advanced: { 
    label: 'Avancé', 
    color: 'from-blue-400 to-indigo-500',
    description: 'Nécessite quelques connaissances techniques'
  },
  expert: { 
    label: 'Expert', 
    color: 'from-orange-400 to-red-500',
    description: 'Pour utilisateurs expérimentés uniquement'
  }
};

const categoryIcons: Record<string, typeof Cpu> = {
  system: Settings,
  gpu: Monitor,
  cpu: Cpu,
  ram: Zap,
  bios: HardDrive,
  maintenance: Wrench
};

const categoryLabels: Record<string, string> = {
  system: 'Système',
  gpu: 'Carte Graphique',
  cpu: 'Processeur',
  ram: 'Mémoire RAM',
  bios: 'BIOS/UEFI',
  maintenance: 'Maintenance'
};

const OptimizationCard = ({ optimization }: { optimization: Optimization }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = categoryIcons[optimization.category] || Settings;
  const levelInfo = levelLabels[optimization.level];

  return (
    <Card variant="interactive" className="overflow-hidden">
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left"
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-base font-semibold leading-tight mb-1">
                  {optimization.title}
                </CardTitle>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {optimization.description}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className={`px-2 py-1 rounded-md text-xs font-medium bg-gradient-to-r ${levelInfo.color} text-background`}>
                {levelInfo.label}
              </span>
              {isExpanded ? (
                <ChevronUp className="w-5 h-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              )}
            </div>
          </div>
        </CardHeader>
      </button>

      {isExpanded && (
        <CardContent className="pt-0 animate-fade-in">
          {optimization.warning && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 mb-4">
              <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive">{optimization.warning}</p>
            </div>
          )}

          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-foreground">Étapes :</h4>
            <ol className="space-y-2">
              {optimization.steps.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                    {index + 1}
                  </span>
                  <span className="text-sm text-muted-foreground leading-relaxed">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </CardContent>
      )}
    </Card>
  );
};

const ResultsSection = ({ specs, onBack }: ResultsSectionProps) => {
  const [selectedLevel, setSelectedLevel] = useState<OptimizationLevel | 'all'>('all');
  
  const allOptimizations = getOptimizationsForSpecs(specs);
  const filteredOptimizations = selectedLevel === 'all' 
    ? allOptimizations 
    : allOptimizations.filter(opt => opt.level === selectedLevel);

  const profileLabels = {
    gaming: 'Gaming',
    work: 'Travail',
    streaming: 'Streaming'
  };

  return (
    <section className="min-h-screen py-24 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Nouvelle analyse
          </Button>

          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Vos <span className="gradient-text">recommandations</span>
          </h1>

          {/* Specs Summary */}
          <Card variant="glass" className="mb-6">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">CPU:</span>
                  <p className="font-medium">{specs.cpuBrand.toUpperCase()} {specs.cpuModel}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">GPU:</span>
                  <p className="font-medium">
                    {specs.gpuType === 'integrated' ? 'Intégré' : specs.gpuType.toUpperCase()} {specs.gpuModel}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">RAM:</span>
                  <p className="font-medium">{specs.ramAmount} Go</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Profil:</span>
                  <p className="font-medium">{profileLabels[specs.profile]}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Level Filter */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedLevel === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedLevel('all')}
            >
              Tous ({allOptimizations.length})
            </Button>
            {(['basic', 'advanced', 'expert'] as OptimizationLevel[]).map((level) => {
              const count = allOptimizations.filter(o => o.level === level).length;
              const info = levelLabels[level];
              return (
                <Button
                  key={level}
                  variant={selectedLevel === level ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedLevel(level)}
                >
                  {info.label} ({count})
                </Button>
              );
            })}
          </div>
        </div>

        {/* Optimizations List */}
        <div className="space-y-4">
          {filteredOptimizations.length === 0 ? (
            <Card variant="glass" className="p-8 text-center">
              <p className="text-muted-foreground">
                Aucune optimisation trouvée pour ce niveau.
              </p>
            </Card>
          ) : (
            filteredOptimizations.map((optimization) => (
              <OptimizationCard key={optimization.id} optimization={optimization} />
            ))
          )}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground text-sm mb-4">
            Appliquez ces optimisations progressivement et testez la stabilité après chaque changement.
          </p>
          <Button variant="hero" onClick={onBack}>
            Faire une nouvelle analyse
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
