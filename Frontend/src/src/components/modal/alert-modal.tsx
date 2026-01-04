'use client';
import { useEffect, useState } from 'react';
import { Modal } from '../ui/overlays/modal';
import { Button } from '../ui/form-elements/button';

interface AlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading: boolean;
}

export const AlertModal: React.FC<AlertModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  loading
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <Modal
      title='Êtes-vous sûr?'
      description='Vous ne pourrez pas revenir en arrière après cette action !'
      isOpen={isOpen}
      onClose={onClose}
    >
      <div className='flex w-full items-center justify-end space-x-2 pt-6'>
        <Button disabled={loading} variant='outline' onClick={onClose}>
          Annuler
        </Button>
        <Button disabled={loading} variant='destructive' onClick={onConfirm}>
          Supprimer définitivement
        </Button>
      </div>
    </Modal>
  );
};