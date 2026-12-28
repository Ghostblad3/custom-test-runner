import { Button } from '@mui/material';
import { Heavy0535 } from '../barrel-components';

export interface StackedDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedDeleteButton({ label = 'StackedDeleteButton', onAction }: StackedDeleteButtonProps) {
  return (
    <>
      <Heavy0535 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
