'use client';

import { Fragment } from 'react';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from './breadcrumb';
import { useBreadcrumbs } from '@/src/components/hooks/use-breadcrumbs';
import { Dot } from 'lucide-react';

export function Breadcrumbs() {
  const items = useBreadcrumbs();
  if (items.length === 0) return null;

  // Limiter les éléments à 3
  const limitedItems = items.slice(0, 3);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {limitedItems.map((item, index) => (
          <Fragment key={item.title}>
            {index !== limitedItems.length - 1 && (
              <BreadcrumbItem className='hidden md:block'>
                <BreadcrumbLink href={item.link}>{item.title}</BreadcrumbLink>
              </BreadcrumbItem>
            )}
            {index < limitedItems.length - 1 && (
              <BreadcrumbSeparator className='hidden md:block'>
                <Dot />
              </BreadcrumbSeparator>
            )}
            {index === limitedItems.length - 1 && (
              <BreadcrumbPage>{item.title}</BreadcrumbPage>
            )}
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}