'use client';

import React, { useState, useRef, useEffect } from 'react';
import { IconSearch, IconFilter, IconX, IconKeyboard } from '@tabler/icons-react';
import { Button } from './button';
import { Input } from './input';
import { Badge } from '../display/badge';
import { useGlobalSearch } from '@/features/shared/hooks/use-global-search';

import Link from 'next/link';

interface AdvancedSearchProps {
  placeholder?: string;
  className?: string;
  showFilters?: boolean;
  showShortcuts?: boolean;
}

export default function AdvancedSearch({ 
  placeholder = "Rechercher...", 
  className = "",
  showFilters = true,
  showShortcuts = true
}: AdvancedSearchProps) {
  const { 
    query, 
    setQuery, 
    results, 
    isLoading, 
    isOpen, 
    error, 
    closeSearch, 
    clearSearch, 
    openSearch  } = useGlobalSearch();
  
  const [showShortcutsPanel, setShowShortcutsPanel] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Raccourcis clavier disponibles
  const shortcuts = [
    { key: '⌘K', description: 'Ouvrir la recherche' },
    { key: 'Esc', description: 'Fermer la recherche' },
    { key: '↑↓', description: 'Naviguer dans les résultats' },
    { key: 'Enter', description: 'Sélectionner un résultat' },
    { key: '⌘+', description: 'Filtrer par catégorie' }
  ];

  // Filtres disponibles
  const availableFilters = [
    'Candidats',
    'Élèves', 
    'Classes',
    'Sections',
    'Niveaux',
    'Cycles',
    'Années Académiques',
    'Parents',
    'Paiements',
    'Frais',
    'Tranches',
    'Demandes d\'Admission'
  ];

  const handleInputFocus = () => {
    openSearch();
  };

  const handleClearSearch = () => {
    clearSearch();
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeSearch();
      setShowShortcutsPanel(false);
      inputRef.current?.blur();
    }
    
    // Raccourci Cmd+K pour ouvrir la recherche
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      inputRef.current?.focus();
    }
  };

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const clearFilters = () => {
    setActiveFilters([]);
  };

  const filteredResults = activeFilters.length > 0 
    ? results.filter(category => activeFilters.includes(category.name))
    : results;

  // Fermer la recherche quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.advanced-search-container')) {
        closeSearch();
        setShowShortcutsPanel(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [closeSearch]);

  return (
    <div className={`advanced-search-container relative w-full ${className}`}>
      <div className="relative">
        <IconSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          className="pl-10 pr-20 w-full md:w-40 lg:w-64"
        />
        
        {/* Boutons d'action */}
        <div className="absolute right-1 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
          {query && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearSearch}
              className="h-6 w-6 p-0 hover:bg-muted"
            >
              <IconX className="h-3 w-3" />
            </Button>
          )}
          
          {showShortcuts && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowShortcutsPanel(!showShortcutsPanel)}
              className="h-6 w-6 p-0 hover:bg-muted"
              title="Raccourcis clavier"
            >
              <IconKeyboard className="h-3 w-3" />
            </Button>
          )}
        </div>
      </div>

      {/* Filtres actifs */}
      {activeFilters.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {activeFilters.map(filter => (
            <Badge
              key={filter}
              variant="secondary"
              className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
              onClick={() => toggleFilter(filter)}
            >
              {filter} ×
            </Badge>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="h-6 px-2 text-xs"
          >
            Effacer tous les filtres
          </Button>
        </div>
      )}

      {/* Panneau des raccourcis */}
      {showShortcutsPanel && (
        <div className="absolute top-full left-0 mt-2 bg-background border rounded-lg shadow-lg z-50 p-4 min-w-[300px]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium">Raccourcis clavier</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowShortcutsPanel(false)}
              className="h-6 w-6 p-0"
            >
              <IconX className="h-3 w-3" />
            </Button>
          </div>
          <div className="space-y-2">
            {shortcuts.map((shortcut, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{shortcut.description}</span>
                <Badge variant="outline" className="font-mono text-xs">
                  {shortcut.key}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Zone de résultats */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-background border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto min-w-[400px]">
          {error ? (
            <div className="p-4 text-center text-destructive">
              <div className="flex flex-col items-center gap-2">
                <IconSearch className="h-8 w-8 opacity-50" />
                <div>
                  <div className="font-medium">Erreur de recherche</div>
                  <div className="text-sm">{error}</div>
                </div>
              </div>
            </div>
          ) : isLoading ? (
            <div className="p-4 text-center text-muted-foreground">
              <div className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                Recherche en cours...
              </div>
            </div>
          ) : filteredResults.length > 0 ? (
            <div className="p-2">
              {/* En-tête avec nombre total de résultats et filtres */}
              <div className="px-3 py-2 text-sm text-muted-foreground border-b bg-muted/50">
                <div className="flex items-center justify-between">
                  <span>
                    {filteredResults.reduce((total, cat) => total + cat.results.length, 0)} résultat(s) trouvé(s)
                    {activeFilters.length > 0 && ` dans ${activeFilters.length} catégorie(s)`}
                  </span>
                  {showFilters && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowShortcutsPanel(!showShortcutsPanel)}
                      className="h-6 px-2 text-xs"
                    >
                      <IconFilter className="h-3 w-3 mr-1" />
                      Filtres
                    </Button>
                  )}
                </div>
              </div>
              
              {/* Filtres rapides */}
              {showFilters && (
                <div className="px-3 py-2 border-b bg-muted/30">
                  <div className="flex flex-wrap gap-1">
                    {availableFilters.map(filter => (
                      <Badge
                        key={filter}
                        variant={activeFilters.includes(filter) ? "default" : "outline"}
                        className="cursor-pointer text-xs"
                        onClick={() => toggleFilter(filter)}
                      >
                        {filter}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Résultats */}
              {filteredResults.map((category) => (
                <div key={category.name} className="mb-4 last:mb-0">
                  <div className="px-3 py-2 text-sm font-medium text-muted-foreground border-b">
                    {category.name} ({category.results.length})
                  </div>
                  <div className="space-y-1">
                    {category.results.map((result) => (
                      <Link
                        key={result.id}
                        href={result.url}
                        onClick={() => closeSearch()}
                        className="flex items-center gap-3 p-3 rounded-md hover:bg-muted transition-colors"
                      >
                        <span className="text-lg">{result.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm truncate">
                            {result.title}
                          </div>
                          {result.subtitle && (
                            <div className="text-xs text-muted-foreground truncate">
                              {result.subtitle}
                            </div>
                          )}
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {result.category}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : query.trim() ? (
            <div className="p-4 text-center text-muted-foreground">
              <div className="flex flex-col items-center gap-2">
                <IconSearch className="h-8 w-8 opacity-50" />
                <div>
                  <div className="font-medium">Aucun résultat trouvé</div>
                  <div className="text-sm">
                    {activeFilters.length > 0 
                      ? 'Essayez de modifier vos filtres ou utilisez d\'autres mots-clés'
                      : 'Essayez avec d\'autres mots-clés'
                    }
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

