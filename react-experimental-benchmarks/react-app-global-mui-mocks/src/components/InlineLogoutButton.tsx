import { Button } from '@mui/material';

export interface InlineLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineLogoutButton({ label = 'InlineLogoutButton', onAction }: InlineLogoutButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
