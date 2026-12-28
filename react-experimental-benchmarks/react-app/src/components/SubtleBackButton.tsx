import { Button } from '@mui/material';

export interface SubtleBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleBackButton({ label = 'SubtleBackButton', onAction }: SubtleBackButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
