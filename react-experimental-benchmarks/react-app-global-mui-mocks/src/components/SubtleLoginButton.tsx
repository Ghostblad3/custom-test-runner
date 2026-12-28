import { Button } from '@mui/material';

export interface SubtleLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleLoginButton({ label = 'SubtleLoginButton', onAction }: SubtleLoginButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
