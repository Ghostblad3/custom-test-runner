import { Button } from '@mui/material';

export interface PrimaryLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryLoginButton({ label = 'PrimaryLoginButton', onAction }: PrimaryLoginButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
