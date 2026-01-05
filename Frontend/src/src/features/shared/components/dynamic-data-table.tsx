'use client';

import { useState, useMemo } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { useQueryState, parseAsInteger } from 'nuqs';
import { DataTable } from '@/src/components/ui/table/data-table';
import { DataTableToolbar } from '@/src/components/ui/table/data-table-toolbar';
import { Input } from '@/src/components/ui/form-elements/input';
import { useDataTable } from '@/src/hooks/use-data-table';

interface DynamicDataTableProps<TData, TValue> {
  data: TData[];
  totalItems: number;
  columns: ColumnDef<TData, TValue>[];
  defaultPageSize?: number;
  pageSizeOptions?: number[];
  toolbarChildren?: React.ReactNode;
  filters?: { [key: string]: string | undefined };
}

export function DynamicDataTable<TData extends { [key: string]: unknown }, TValue>({
  data,
  columns,
  defaultPageSize = 10,
  toolbarChildren,
  filters
}: DynamicDataTableProps<TData, TValue>) {

  const [pageSize] = useQueryState(
    'perPage',
    parseAsInteger.withDefault(defaultPageSize)
  );
  const [page] = useQueryState(
    'page',
    parseAsInteger.withDefault(1)
  ); const [search, setSearch] = useState('');

  // Filtrage dynamique (case-insensitive, sur tous les champs string)
  const filteredData = useMemo(() => {
    let current = data;

    // apply simple key-based filters if provided (exact match or 'all')
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (!value || value === 'all') return;
        current = current.filter(row => {
          const v = (row as any)[key];
          if (v === undefined || v === null) return false;
          if (typeof v === 'string') return v === value;
          return String(v) === String(value);
        });
      });
    }

    if (!search) return current;
    const searchLower = search.toLowerCase();
    return current.filter(row =>
      Object.values(row).some(
        value =>
          typeof value === 'string' && value.toLowerCase().includes(searchLower)
      )
    );
  }, [data, search, filters]);

  // Pagination côté client
  const pageCount = Math.ceil(filteredData.length / pageSize);
  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, page, pageSize]);

  const { table } = useDataTable({
    data: paginatedData,
    columns,
    pageCount,
    shallow: false,
    debounceMs: 500
  });

  return (
    <DataTable table={table}>
      <DataTableToolbar table={table}>
        <Input type='text' placeholder='Rechercher...' value={search} onChange={e => setSearch(e.target.value)}></Input>
        {toolbarChildren}
      </DataTableToolbar>
    </DataTable>
  );
}