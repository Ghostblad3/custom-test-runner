import { Button } from '@mui/material';
import { Heavy0644 } from '../barrel-components';

export interface FloatingLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingLogoutButton({ label = 'FloatingLogoutButton', onAction }: FloatingLogoutButtonProps) {
  return (
    <>
      <Heavy0644 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
