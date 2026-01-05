'use client';

import { Button } from '@/src/components/ui/form-elements/button';
import { PATH_HOME } from '@/src/config/paths';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className='absolute top-1/2 left-1/2 mb-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-center'>
      <span className='from-foreground bg-linear-to-b to-transparent bg-clip-text text-[10rem] leading-none font-extrabold text-transparent'>
        404
      </span>
      <h2 className='font-heading my-2 text-2xl font-bold'>
        Ooops !
      </h2>
      <p>
        Désolé ! La page que vous tentez de visiter n&apos;est pas accessible.
      </p>
      <div className='mt-8 flex justify-center gap-2'>
        <Button onClick={() => router.back()} variant='default' size='lg'>
          Retourner en arrière
        </Button>
        <Button onClick={() => router.push(PATH_HOME.root)} variant='ghost' size='lg'>
          Retour à l'accueil
        </Button>
      </div>
    </div>
  );
}