'use client';

import React, { useRef, useEffect } from 'react';
import { IconSearch, IconX, IconChevronRight } from '@tabler/icons-react';
import { Button } from './button';
import { Input } from './input';
import { useGlobalSearch } from '@/features/shared/hooks/use-global-search';
import Link from 'next/link';

export default function SearchInput() {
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
      if (!target.closest('.search-container')) {
        closeSearch();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [closeSearch]);

  return (
    <div className="search-container relative w-full">
      <div className="relative">
        <IconSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          placeholder="Rechercher..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          className="pl-10 pr-10 w-full md:w-40 lg:w-64"
        />
        {query && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearSearch}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0 hover:bg-muted"
          >
            <IconX className="h-3 w-3" />
          </Button>
        )}
      </div>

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
          ) : results.length > 0 ? (
            <div className="p-2">
              {/* En-tête avec nombre total de résultats */}
              <div className="px-3 py-2 text-sm text-muted-foreground border-b bg-muted/50">
                {totalResults} résultat{totalResults > 1 ? 's' : ''} trouvé{totalResults > 1 ? 's' : ''} pour "{query}"
              </div>
              
              {results.map((category) => (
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
                        <IconChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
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
                  <div className="text-sm">Essayez avec d'autres mots-clés</div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
