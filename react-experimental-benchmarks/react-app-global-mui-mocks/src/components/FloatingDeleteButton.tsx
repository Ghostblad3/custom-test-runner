import { Button } from '@mui/material';

export interface FloatingDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingDeleteButton({ label = 'FloatingDeleteButton', onAction }: FloatingDeleteButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
