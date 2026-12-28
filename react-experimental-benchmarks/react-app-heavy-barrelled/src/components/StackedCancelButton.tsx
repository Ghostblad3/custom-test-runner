import { Button } from '@mui/material';
import { Heavy0177 } from '../barrel-components';

export interface StackedCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedCancelButton({ label = 'StackedCancelButton', onAction }: StackedCancelButtonProps) {
  return (
    <>
      <Heavy0177 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
