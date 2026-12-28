import { Button } from '@mui/material';
import { Heavy0027 } from '../barrel-components';

export interface StackedSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedSaveButton({ label = 'StackedSaveButton', onAction }: StackedSaveButtonProps) {
  return (
    <>
      <Heavy0027 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
