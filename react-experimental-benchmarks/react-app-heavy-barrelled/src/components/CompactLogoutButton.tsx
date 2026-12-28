import { Button } from '@mui/material';
import { Heavy0713 } from '../barrel-components';

export interface CompactLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactLogoutButton({ label = 'CompactLogoutButton', onAction }: CompactLogoutButtonProps) {
  return (
    <>
      <Heavy0713 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
