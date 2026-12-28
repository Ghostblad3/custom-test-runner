import { Button } from '@mui/material';

export interface FloatingSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingSaveButton({ label = 'FloatingSaveButton', onAction }: FloatingSaveButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
