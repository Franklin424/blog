'use client';

import type { Table } from '@tanstack/react-table';
import * as React from 'react';

import { DataTableViewOptions } from '@/src/components/ui/table/data-table-view-options';
import { cn } from '@/src/lib/utils';

interface DataTableToolbarProps<TData> extends React.ComponentProps<'div'> {
  table: Table<TData>;
}

export function DataTableToolbar<TData>({
  table,
  children,
  className,
  ...props
}: DataTableToolbarProps<TData>) {
  return (
    <div
      role='toolbar'
      aria-orientation='horizontal'
      className={cn(
        'flex w-full items-end justify-end gap-2 p-1',
        className
      )}
      {...props}
    >
      <div className='flex w-full items-center justify-between'>
        <div className='flex items-center gap-2'>
          {children}
        </div>
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}