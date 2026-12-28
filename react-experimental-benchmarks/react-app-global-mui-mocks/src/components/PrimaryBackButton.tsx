import { Button } from '@mui/material';

export interface PrimaryBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryBackButton({ label = 'PrimaryBackButton', onAction }: PrimaryBackButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
