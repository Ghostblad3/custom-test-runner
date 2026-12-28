import { Button } from '@mui/material';

export interface CompactLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactLogoutButton({ label = 'CompactLogoutButton', onAction }: CompactLogoutButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
