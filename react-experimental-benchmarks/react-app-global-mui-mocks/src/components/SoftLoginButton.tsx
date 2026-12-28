import { Button } from '@mui/material';

export interface SoftLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftLoginButton({ label = 'SoftLoginButton', onAction }: SoftLoginButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
