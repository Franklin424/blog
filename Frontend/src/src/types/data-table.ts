import { DataTableConfig } from '@/src/components/config/data-table';
import { FilterItemSchema } from '@/src/lib/parsers';
import type { ColumnSort, Row } from '@tanstack/react-table';

// Re-exporting the Option type from the original file
export interface Option {
  label: string;
  value: string;
  count?: number;
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
}

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData, TValue> { // eslint-disable-line @typescript-eslint/no-unused-vars
    options?: Option[];
    range?: [number, number];
    unit?: string;
    label?: string;
    placeholder?: string;
    variant?: string;
    icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  }
}

export type FilterOperator = DataTableConfig['operators'][number];
export type FilterVariant = DataTableConfig['filterVariants'][number];
export type JoinOperator = DataTableConfig['joinOperators'][number];

export interface ExtendedColumnSort<TData> extends Omit<ColumnSort, 'id'> {
  id: Extract<keyof TData, string>;
}

export interface ExtendedColumnFilter<TData> extends FilterItemSchema {
  id: Extract<keyof TData, string>;
}

export interface DataTableRowAction<TData> {
  row: Row<TData>;
  variant: 'update' | 'delete';
}


