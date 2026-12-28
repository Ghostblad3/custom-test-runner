import { Button } from '@mui/material';
import { Heavy0833 } from '../barrel-components';

export interface PrimaryLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryLogoutButton({ label = 'PrimaryLogoutButton', onAction }: PrimaryLogoutButtonProps) {
  return (
    <>
      <Heavy0833 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
