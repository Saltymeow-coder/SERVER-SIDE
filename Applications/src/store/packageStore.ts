import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Package } from '../types';
import { packages as initialPackages } from '../data/packages';

interface PackageState {
  packages: Package[];
  addPackage: (pkg: Omit<Package, 'id'>) => void;
  updatePackage: (id: string, data: Partial<Package>) => void;
  deletePackage: (id: string) => void;
  toggleAvailability: (id: string) => void;
  getPackageById: (id: string) => Package | undefined;
  getPackagesByCategory: (category: Package['category']) => Package[];
  searchPackages: (query: string) => Package[];
}

export const usePackageStore = create<PackageState>()(
  persist(
    (set, get) => ({
      packages: initialPackages,

      addPackage: (pkgData) => {
        const newPackage: Package = {
          ...pkgData,
          id: `pkg-${Date.now()}`
        };
        set({ packages: [...get().packages, newPackage] });
      },

      updatePackage: (id, data) => {
        set({
          packages: get().packages.map(pkg =>
            pkg.id === id ? { ...pkg, ...data } : pkg
          )
        });
      },

      deletePackage: (id) => {
        set({ packages: get().packages.filter(pkg => pkg.id !== id) });
      },

      toggleAvailability: (id) => {
        set({
          packages: get().packages.map(pkg =>
            pkg.id === id ? { ...pkg, available: !pkg.available } : pkg
          )
        });
      },

      getPackageById: (id) => {
        return get().packages.find(pkg => pkg.id === id);
      },

      getPackagesByCategory: (category) => {
        return get().packages.filter(pkg => pkg.category === category && pkg.available);
      },

      searchPackages: (query) => {
        const searchTerm = query.toLowerCase();
        return get().packages.filter(pkg =>
          pkg.available && (
            pkg.name.toLowerCase().includes(searchTerm) ||
            pkg.description.toLowerCase().includes(searchTerm) ||
            pkg.location.toLowerCase().includes(searchTerm)
          )
        );
      }
    }),
    {
      name: 'package-storage'
    }
  )
);
