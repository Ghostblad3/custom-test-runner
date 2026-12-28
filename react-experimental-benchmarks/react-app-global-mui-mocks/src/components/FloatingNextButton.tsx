import { Button } from '@mui/material';

export interface FloatingNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingNextButton({ label = 'FloatingNextButton', onAction }: FloatingNextButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
