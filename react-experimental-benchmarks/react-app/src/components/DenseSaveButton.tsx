import { Button } from '@mui/material';

export interface DenseSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseSaveButton({ label = 'DenseSaveButton', onAction }: DenseSaveButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
