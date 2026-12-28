import { Button } from '@mui/material';
import { Heavy0337 } from '../barrel-components';

export interface StackedLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedLogoutButton({ label = 'StackedLogoutButton', onAction }: StackedLogoutButtonProps) {
  return (
    <>
      <Heavy0337 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
