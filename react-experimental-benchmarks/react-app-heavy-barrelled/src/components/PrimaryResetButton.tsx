import { Button } from '@mui/material';
import { Heavy0415 } from '../barrel-components';

export interface PrimaryResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryResetButton({ label = 'PrimaryResetButton', onAction }: PrimaryResetButtonProps) {
  return (
    <>
      <Heavy0415 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
