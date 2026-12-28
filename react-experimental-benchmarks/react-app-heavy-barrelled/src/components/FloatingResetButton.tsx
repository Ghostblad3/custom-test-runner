import { Button } from '@mui/material';
import { Heavy0321 } from '../barrel-components';

export interface FloatingResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingResetButton({ label = 'FloatingResetButton', onAction }: FloatingResetButtonProps) {
  return (
    <>
      <Heavy0321 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
