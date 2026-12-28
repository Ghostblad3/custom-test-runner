import { Button } from '@mui/material';

export interface PrimaryCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryCopyButton({ label = 'PrimaryCopyButton', onAction }: PrimaryCopyButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
