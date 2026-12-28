import { Button } from '@mui/material';

export interface StackedLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedLoginButton({ label = 'StackedLoginButton', onAction }: StackedLoginButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
