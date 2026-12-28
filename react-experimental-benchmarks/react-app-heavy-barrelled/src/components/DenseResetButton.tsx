import { Button } from '@mui/material';
import { Heavy0982 } from '../barrel-components';

export interface DenseResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseResetButton({ label = 'DenseResetButton', onAction }: DenseResetButtonProps) {
  return (
    <>
      <Heavy0982 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
