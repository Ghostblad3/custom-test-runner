import { Button } from '@mui/material';
import { Heavy0958 } from '../barrel-components';

export interface SoftLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftLogoutButton({ label = 'SoftLogoutButton', onAction }: SoftLogoutButtonProps) {
  return (
    <>
      <Heavy0958 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
