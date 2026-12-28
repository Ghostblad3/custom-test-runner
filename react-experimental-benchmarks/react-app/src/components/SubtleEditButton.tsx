import { Button } from '@mui/material';

export interface SubtleEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleEditButton({ label = 'SubtleEditButton', onAction }: SubtleEditButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
