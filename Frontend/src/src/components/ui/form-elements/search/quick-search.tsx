'use client';

import React, { useRef, useEffect } from 'react';
import { IconSearch, IconX } from '@tabler/icons-react';
import { Button } from '../button';
import { Input } from '../input';
import { useGlobalSearch } from '@/features/shared/hooks/use-global-search';
import { Badge } from '../../display/badge';

interface QuickSearchProps {
  placeholder?: string;
  className?: string;
  compact?: boolean;
  showResultsCount?: boolean;
}

export default function QuickSearch({ 
  placeholder = "Rechercher...", 
  className = "",
  compact = false,
  showResultsCount = true
}: QuickSearchProps) {
  const { 
    query, 
    setQuery, 
    results, 
    isLoading, 
    isOpen, 
    error, 
    closeSearch, 
    clearSearch, 
    openSearch,
    totalResults 
  } = useGlobalSearch();
  
  const inputRef = useRef<HTMLInputElement>(null);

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
      inputRef.current?.blur();
    }
  };

  // Fermer la recherche quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.quick-search-container')) {
        closeSearch();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [closeSearch]);

  return (
    <div className={`quick-search-container relative ${compact ? 'w-32' : 'w-full max-w-sm'} ${className}`}>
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
          className={`pl-10 ${compact ? 'pr-8' : 'pr-10'} w-full`}
        />
        {query && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearSearch}
            className={`absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0 hover:bg-muted ${compact ? 'w-6' : ''}`}
          >
            <IconX className="h-3 w-3" />
          </Button>
        )}
      </div>

      {/* Indicateur de résultats (optionnel) */}
      {showResultsCount && query && !isOpen && (
        <div className="absolute -bottom-6 left-0">
          <Badge variant="outline" className="text-xs">
            {isLoading ? '...' : totalResults} résultat{totalResults !== 1 ? 's' : ''}
          </Badge>
        </div>
      )}

      {/* Zone de résultats */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-background border rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto min-w-[300px]">
          {error ? (
            <div className="p-3 text-center text-destructive text-sm">
              Erreur: {error}
            </div>
          ) : isLoading ? (
            <div className="p-3 text-center text-muted-foreground text-sm">
              <div className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-primary"></div>
                Recherche...
              </div>
            </div>
          ) : results.length > 0 ? (
            <div className="p-2">
              {/* En-tête compact */}
              <div className="px-2 py-1 text-xs text-muted-foreground border-b bg-muted/50">
                {totalResults} résultat{totalResults > 1 ? 's' : ''} pour "{query}"
              </div>
              
              {/* Résultats compacts */}
              {results.slice(0, 3).map((category) => (
                <div key={category.name} className="mb-2 last:mb-0">
                  <div className="px-2 py-1 text-xs font-medium text-muted-foreground">
                    {category.name}
                  </div>
                  <div className="space-y-1">
                    {category.results.slice(0, 2).map((result) => (
                      <div
                        key={result.id}
                        className="flex items-center gap-2 p-2 rounded text-sm hover:bg-muted cursor-pointer"
                        onClick={() => {
                          window.location.href = result.url;
                          closeSearch();
                        }}
                      >
                        <span className="text-sm">{result.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate text-xs">
                            {result.title}
                          </div>
                          {result.subtitle && (
                            <div className="text-xs text-muted-foreground truncate">
                              {result.subtitle}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              
              {/* Lien "Voir plus" si il y a plus de résultats */}
              {totalResults > 6 && (
                <div className="px-2 py-1 text-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs h-6"
                    onClick={() => {
                      // Ici vous pourriez ouvrir une page de recherche complète
                      console.log('Ouvrir recherche complète');
                    }}
                  >
                    Voir tous les {totalResults} résultats
                  </Button>
                </div>
              )}
            </div>
          ) : query.trim() ? (
            <div className="p-3 text-center text-muted-foreground text-sm">
              Aucun résultat trouvé
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

