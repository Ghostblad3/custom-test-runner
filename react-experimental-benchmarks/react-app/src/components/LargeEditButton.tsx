import { Button } from '@mui/material';

export interface LargeEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeEditButton({ label = 'LargeEditButton', onAction }: LargeEditButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
