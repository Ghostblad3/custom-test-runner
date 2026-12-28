import { Button } from '@mui/material';

export interface FloatingBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingBackButton({ label = 'FloatingBackButton', onAction }: FloatingBackButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
