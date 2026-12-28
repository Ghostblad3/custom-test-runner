import { Button } from '@mui/material';

export interface LargeLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeLoginButton({ label = 'LargeLoginButton', onAction }: LargeLoginButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
