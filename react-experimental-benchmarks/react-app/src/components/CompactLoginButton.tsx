import { Button } from '@mui/material';

export interface CompactLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactLoginButton({ label = 'CompactLoginButton', onAction }: CompactLoginButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
