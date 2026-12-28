import { Button } from '@mui/material';

export interface InlineLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineLoginButton({ label = 'InlineLoginButton', onAction }: InlineLoginButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
