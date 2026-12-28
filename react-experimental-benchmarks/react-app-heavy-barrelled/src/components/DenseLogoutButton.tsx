import { Button } from '@mui/material';
import { Heavy0622 } from '../barrel-components';

export interface DenseLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseLogoutButton({ label = 'DenseLogoutButton', onAction }: DenseLogoutButtonProps) {
  return (
    <>
      <Heavy0622 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
