import { Button } from '@mui/material';
import { Heavy0176 } from '../barrel-components';

export interface StackedResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedResetButton({ label = 'StackedResetButton', onAction }: StackedResetButtonProps) {
  return (
    <>
      <Heavy0176 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
