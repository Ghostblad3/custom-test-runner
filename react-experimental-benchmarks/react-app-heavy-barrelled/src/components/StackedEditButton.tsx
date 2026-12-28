import { Button } from '@mui/material';
import { Heavy0670 } from '../barrel-components';

export interface StackedEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedEditButton({ label = 'StackedEditButton', onAction }: StackedEditButtonProps) {
  return (
    <>
      <Heavy0670 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
