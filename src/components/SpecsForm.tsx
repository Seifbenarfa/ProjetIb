import { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, Cpu, Monitor, MemoryStick, HardDrive, Target, Gamepad2, Briefcase, Video, AlertCircle, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PCSpecs, CPUBrand, GPUType, ProfileType } from '@/types/pc-specs';
import { isValidCPU, isValidGPU, getCPUSuggestions, getGPUSuggestions } from '@/data/valid-hardware';

interface SpecsFormProps {
  onSubmit: (specs: PCSpecs) => void;
  onBack: () => void;
}

const SpecsForm = ({ onSubmit, onBack }: SpecsFormProps) => {
  const [step, setStep] = useState(1);
  const [specs, setSpecs] = useState<Partial<PCSpecs>>({});
  const [cpuError, setCpuError] = useState<string | null>(null);
  const [gpuError, setGpuError] = useState<string | null>(null);
  const [showCpuSuggestions, setShowCpuSuggestions] = useState(false);
  const [showGpuSuggestions, setShowGpuSuggestions] = useState(false);

  const totalSteps = 5;

  // Suggestions pour CPU
  const cpuSuggestions = useMemo(() => {
    if (!specs.cpuBrand || !specs.cpuModel) return [];
    return getCPUSuggestions(specs.cpuBrand, specs.cpuModel);
  }, [specs.cpuBrand, specs.cpuModel]);

  // Suggestions pour GPU
  const gpuSuggestions = useMemo(() => {
    if (!specs.gpuType || specs.gpuType === 'integrated' || !specs.gpuModel) return [];
    return getGPUSuggestions(specs.gpuType, specs.gpuModel);
  }, [specs.gpuType, specs.gpuModel]);

  // Validation du CPU
  const isCpuValid = useMemo(() => {
    if (!specs.cpuBrand || !specs.cpuModel) return false;
    return isValidCPU(specs.cpuBrand, specs.cpuModel);
  }, [specs.cpuBrand, specs.cpuModel]);

  // Validation du GPU
  const isGpuValid = useMemo(() => {
    if (!specs.gpuType) return false;
    if (specs.gpuType === 'integrated') return true;
    if (!specs.gpuModel) return false;
    return isValidGPU(specs.gpuType, specs.gpuModel);
  }, [specs.gpuType, specs.gpuModel]);

  const handleCpuModelChange = (value: string) => {
    setSpecs({ ...specs, cpuModel: value });
    setCpuError(null);
    setShowCpuSuggestions(true);
  };

  const handleCpuModelBlur = () => {
    setTimeout(() => setShowCpuSuggestions(false), 200);
    if (specs.cpuModel && specs.cpuBrand && !isValidCPU(specs.cpuBrand, specs.cpuModel)) {
      setCpuError("Ce processeur n'est pas dans notre base de données. Veuillez sélectionner un modèle valide.");
    }
  };

  const handleGpuModelChange = (value: string) => {
    setSpecs({ ...specs, gpuModel: value });
    setGpuError(null);
    setShowGpuSuggestions(true);
  };

  const handleGpuModelBlur = () => {
    setTimeout(() => setShowGpuSuggestions(false), 200);
    if (specs.gpuModel && specs.gpuType && specs.gpuType !== 'integrated' && !isValidGPU(specs.gpuType, specs.gpuModel)) {
      setGpuError("Cette carte graphique n'est pas dans notre base de données. Veuillez sélectionner un modèle valide.");
    }
  };

  const selectCpuSuggestion = (suggestion: string) => {
    setSpecs({ ...specs, cpuModel: suggestion });
    setCpuError(null);
    setShowCpuSuggestions(false);
  };

  const selectGpuSuggestion = (suggestion: string) => {
    setSpecs({ ...specs, gpuModel: suggestion });
    setGpuError(null);
    setShowGpuSuggestions(false);
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onSubmit(specs as PCSpecs);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1: return specs.cpuBrand;
      case 2: return specs.cpuModel && isCpuValid;
      case 3: return specs.gpuType && isGpuValid;
      case 4: return specs.ramAmount && specs.storageType;
      case 5: return specs.profile;
      default: return false;
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center py-24 px-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Étape {step} sur {totalSteps}</span>
            <span className="text-sm text-primary">{Math.round((step / totalSteps) * 100)}%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-cyan-400 transition-all duration-500"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <Card variant="glow" className="animate-fade-in">
          <CardHeader className="text-center pb-2">
            {step === 1 && (
              <>
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Cpu className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Marque de votre processeur</CardTitle>
                <CardDescription>Quel est le fabricant de votre CPU ?</CardDescription>
              </>
            )}
            {step === 2 && (
              <>
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Cpu className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Modèle de votre processeur</CardTitle>
                <CardDescription>Entrez le nom de votre CPU (ex: Core i5-12400, Ryzen 5 5600X)</CardDescription>
              </>
            )}
            {step === 3 && (
              <>
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Monitor className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Type de carte graphique</CardTitle>
                <CardDescription>Quel type de GPU avez-vous ?</CardDescription>
              </>
            )}
            {step === 4 && (
              <>
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <MemoryStick className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>RAM et Stockage</CardTitle>
                <CardDescription>Informations sur votre mémoire et disque</CardDescription>
              </>
            )}
            {step === 5 && (
              <>
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Profil d'utilisation</CardTitle>
                <CardDescription>Comment utilisez-vous principalement votre PC ?</CardDescription>
              </>
            )}
          </CardHeader>

          <CardContent className="pt-6">
            {/* Step 1: CPU Brand */}
            {step === 1 && (
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: 'intel', label: 'Intel', desc: 'Core i3, i5, i7, i9...' },
                  { value: 'amd', label: 'AMD', desc: 'Ryzen 3, 5, 7, 9...' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSpecs({ ...specs, cpuBrand: option.value as CPUBrand, cpuModel: '' })}
                    className={`p-6 rounded-xl border-2 transition-all duration-300 text-left ${
                      specs.cpuBrand === option.value
                        ? 'border-primary bg-primary/10 shadow-[0_0_20px_hsl(185_80%_50%_/_0.2)]'
                        : 'border-border hover:border-primary/50 bg-secondary/30'
                    }`}
                  >
                    <div className="font-display text-xl font-bold mb-1">{option.label}</div>
                    <div className="text-sm text-muted-foreground">{option.desc}</div>
                  </button>
                ))}
              </div>
            )}

            {/* Step 2: CPU Model with validation */}
            {step === 2 && (
              <div className="relative">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Ex: Core i5-12400, Ryzen 5 5600X..."
                    value={specs.cpuModel || ''}
                    onChange={(e) => handleCpuModelChange(e.target.value)}
                    onBlur={handleCpuModelBlur}
                    onFocus={() => setShowCpuSuggestions(true)}
                    className={`w-full px-4 py-3 pr-10 rounded-xl bg-secondary border ${
                      cpuError ? 'border-destructive' : isCpuValid ? 'border-green-500' : 'border-border'
                    } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground placeholder:text-muted-foreground`}
                  />
                  {isCpuValid && (
                    <Check className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
                  )}
                </div>

                {/* Suggestions dropdown */}
                {showCpuSuggestions && cpuSuggestions.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-secondary border border-border rounded-xl shadow-lg max-h-48 overflow-y-auto">
                    {cpuSuggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => selectCpuSuggestion(suggestion)}
                        className="w-full px-4 py-2 text-left hover:bg-primary/10 transition-colors first:rounded-t-xl last:rounded-b-xl"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}

                {cpuError && (
                  <div className="flex items-center gap-2 mt-3 text-destructive text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{cpuError}</span>
                  </div>
                )}

                <p className="text-xs text-muted-foreground mt-3">
                  Trouvez ce nom dans Gestionnaire des tâches {">"} Performance {">"} Processeur
                </p>
              </div>
            )}

            {/* Step 3: GPU Type with validation */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { value: 'nvidia', label: 'NVIDIA', desc: 'GeForce GTX, RTX...' },
                    { value: 'amd', label: 'AMD Radeon', desc: 'RX 6000, 7000...' },
                    { value: 'integrated', label: 'Intégré', desc: 'Intel UHD, AMD Radeon Graphics' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSpecs({ ...specs, gpuType: option.value as GPUType, gpuModel: '' });
                        setGpuError(null);
                      }}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                        specs.gpuType === option.value
                          ? 'border-primary bg-primary/10 shadow-[0_0_20px_hsl(185_80%_50%_/_0.2)]'
                          : 'border-border hover:border-primary/50 bg-secondary/30'
                      }`}
                    >
                      <div className="font-display text-lg font-bold">{option.label}</div>
                      <div className="text-sm text-muted-foreground">{option.desc}</div>
                    </button>
                  ))}
                </div>
                {specs.gpuType && specs.gpuType !== 'integrated' && (
                  <div className="relative">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Modèle (ex: RTX 3060, RX 6700 XT)..."
                        value={specs.gpuModel || ''}
                        onChange={(e) => handleGpuModelChange(e.target.value)}
                        onBlur={handleGpuModelBlur}
                        onFocus={() => setShowGpuSuggestions(true)}
                        className={`w-full px-4 py-3 pr-10 rounded-xl bg-secondary border ${
                          gpuError ? 'border-destructive' : isGpuValid ? 'border-green-500' : 'border-border'
                        } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground placeholder:text-muted-foreground`}
                      />
                      {isGpuValid && specs.gpuModel && (
                        <Check className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
                      )}
                    </div>

                    {/* Suggestions dropdown */}
                    {showGpuSuggestions && gpuSuggestions.length > 0 && (
                      <div className="absolute z-10 w-full mt-1 bg-secondary border border-border rounded-xl shadow-lg max-h-48 overflow-y-auto">
                        {gpuSuggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => selectGpuSuggestion(suggestion)}
                            className="w-full px-4 py-2 text-left hover:bg-primary/10 transition-colors first:rounded-t-xl last:rounded-b-xl"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}

                    {gpuError && (
                      <div className="flex items-center gap-2 mt-3 text-destructive text-sm">
                        <AlertCircle className="w-4 h-4" />
                        <span>{gpuError}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Step 4: RAM & Storage - Updated with more RAM options */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-3">Quantité de RAM</label>
                  <div className="grid grid-cols-4 gap-3 mb-3">
                    {[4, 8, 16, 24].map((ram) => (
                      <button
                        key={ram}
                        onClick={() => setSpecs({ ...specs, ramAmount: ram })}
                        className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                          specs.ramAmount === ram
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50 bg-secondary/30'
                        }`}
                      >
                        <div className="font-display font-bold">{ram} Go</div>
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[32, 64, 128].map((ram) => (
                      <button
                        key={ram}
                        onClick={() => setSpecs({ ...specs, ramAmount: ram })}
                        className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                          specs.ramAmount === ram
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50 bg-secondary/30'
                        }`}
                      >
                        <div className="font-display font-bold">{ram} Go</div>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-3">Type de stockage principal</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'hdd', label: 'HDD', desc: 'Disque dur' },
                      { value: 'ssd', label: 'SSD', desc: 'SATA' },
                      { value: 'nvme', label: 'NVMe', desc: 'Le plus rapide' }
                    ].map((storage) => (
                      <button
                        key={storage.value}
                        onClick={() => setSpecs({ ...specs, storageType: storage.value as 'hdd' | 'ssd' | 'nvme' })}
                        className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                          specs.storageType === storage.value
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50 bg-secondary/30'
                        }`}
                      >
                        <div className="font-display font-bold">{storage.label}</div>
                        <div className="text-xs text-muted-foreground">{storage.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Profile */}
            {step === 5 && (
              <div className="grid grid-cols-1 gap-4">
                {[
                  { value: 'gaming', label: 'Gaming', desc: 'Maximiser les FPS et réduire la latence', icon: Gamepad2, color: 'from-green-400 to-emerald-500' },
                  { value: 'work', label: 'Travail', desc: 'Multitâche et productivité optimale', icon: Briefcase, color: 'from-blue-400 to-indigo-500' },
                  { value: 'streaming', label: 'Streaming', desc: 'Équilibre performance et encodage', icon: Video, color: 'from-accent to-pink-500' }
                ].map((profile) => (
                  <button
                    key={profile.value}
                    onClick={() => setSpecs({ ...specs, profile: profile.value as ProfileType })}
                    className={`p-5 rounded-xl border-2 transition-all duration-300 flex items-center gap-4 ${
                      specs.profile === profile.value
                        ? 'border-primary bg-primary/10 shadow-[0_0_20px_hsl(185_80%_50%_/_0.2)]'
                        : 'border-border hover:border-primary/50 bg-secondary/30'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${profile.color} flex items-center justify-center`}>
                      <profile.icon className="w-6 h-6 text-background" />
                    </div>
                    <div className="text-left">
                      <div className="font-display text-lg font-bold">{profile.label}</div>
                      <div className="text-sm text-muted-foreground">{profile.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <Button variant="ghost" onClick={handlePrev}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour
              </Button>
              <Button 
                variant="hero" 
                onClick={handleNext}
                disabled={!canProceed()}
              >
                {step === totalSteps ? 'Voir les recommandations' : 'Continuer'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SpecsForm;
