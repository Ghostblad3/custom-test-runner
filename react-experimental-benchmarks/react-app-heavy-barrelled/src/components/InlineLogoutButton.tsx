import { Button } from '@mui/material';
import { Heavy0388 } from '../barrel-components';

export interface InlineLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineLogoutButton({ label = 'InlineLogoutButton', onAction }: InlineLogoutButtonProps) {
  return (
    <>
      <Heavy0388 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
