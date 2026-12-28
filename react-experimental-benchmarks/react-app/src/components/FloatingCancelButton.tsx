import { Button } from '@mui/material';

export interface FloatingCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingCancelButton({ label = 'FloatingCancelButton', onAction }: FloatingCancelButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
