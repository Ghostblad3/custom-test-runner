import { Button } from '@mui/material';

export interface DenseLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseLoginButton({ label = 'DenseLoginButton', onAction }: DenseLoginButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
