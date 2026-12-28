import { Button } from '@mui/material';

export interface FloatingLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingLoginButton({ label = 'FloatingLoginButton', onAction }: FloatingLoginButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
