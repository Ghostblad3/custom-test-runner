import { Button } from '@mui/material';

export interface FloatingEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingEditButton({ label = 'FloatingEditButton', onAction }: FloatingEditButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
