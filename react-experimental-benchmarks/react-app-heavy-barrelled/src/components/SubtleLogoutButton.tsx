import { Button } from '@mui/material';
import { Heavy0223 } from '../barrel-components';

export interface SubtleLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleLogoutButton({ label = 'SubtleLogoutButton', onAction }: SubtleLogoutButtonProps) {
  return (
    <>
      <Heavy0223 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
