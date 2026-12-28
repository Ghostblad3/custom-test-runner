import { Button } from '@mui/material';

export interface SubtleDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleDeleteButton({ label = 'SubtleDeleteButton', onAction }: SubtleDeleteButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
