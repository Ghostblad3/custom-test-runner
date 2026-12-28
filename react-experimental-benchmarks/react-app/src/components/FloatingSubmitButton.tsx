import { Button } from '@mui/material';

export interface FloatingSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingSubmitButton({ label = 'FloatingSubmitButton', onAction }: FloatingSubmitButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
