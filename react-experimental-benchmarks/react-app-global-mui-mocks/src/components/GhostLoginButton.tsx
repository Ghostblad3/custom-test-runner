import { Button } from '@mui/material';

export interface GhostLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostLoginButton({ label = 'GhostLoginButton', onAction }: GhostLoginButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
