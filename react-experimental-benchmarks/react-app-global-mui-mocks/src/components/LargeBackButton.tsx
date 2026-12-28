import { Button } from '@mui/material';

export interface LargeBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeBackButton({ label = 'LargeBackButton', onAction }: LargeBackButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
