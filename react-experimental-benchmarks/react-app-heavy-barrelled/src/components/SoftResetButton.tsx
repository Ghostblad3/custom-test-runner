import { Button } from '@mui/material';
import { Heavy0367 } from '../barrel-components';

export interface SoftResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftResetButton({ label = 'SoftResetButton', onAction }: SoftResetButtonProps) {
  return (
    <>
      <Heavy0367 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
