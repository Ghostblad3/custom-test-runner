import { Button } from '@mui/material';
import { Heavy0500 } from '../barrel-components';

export interface LargeLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeLogoutButton({ label = 'LargeLogoutButton', onAction }: LargeLogoutButtonProps) {
  return (
    <>
      <Heavy0500 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
