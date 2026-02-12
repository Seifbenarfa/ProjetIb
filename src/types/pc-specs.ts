export type CPUBrand = 'intel' | 'amd';
export type GPUType = 'integrated' | 'nvidia' | 'amd' | 'intel';
export type ProfileType = 'gaming' | 'work' | 'streaming';
export type OptimizationLevel = 'basic' | 'advanced' | 'expert';
export type OptimizationCategory = 'system' | 'gpu' | 'cpu' | 'ram' | 'bios' | 'maintenance' | 'gaming' | 'streaming' | 'work';

export interface PCSpecs {
  cpuBrand: CPUBrand;
  cpuModel: string;
  gpuType: GPUType;
  gpuModel: string;
  ramAmount: number;
  storageType: 'hdd' | 'ssd' | 'nvme';
  profile: ProfileType;
}

export interface Optimization {
  id: string;
  title: string;
  description: string;
  level: OptimizationLevel;
  category: OptimizationCategory;
  steps: string[];
  warning?: string;
  applicable: (specs: PCSpecs) => boolean;
}
