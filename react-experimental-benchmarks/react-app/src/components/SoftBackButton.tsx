import { Button } from '@mui/material';

export interface SoftBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftBackButton({ label = 'SoftBackButton', onAction }: SoftBackButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
