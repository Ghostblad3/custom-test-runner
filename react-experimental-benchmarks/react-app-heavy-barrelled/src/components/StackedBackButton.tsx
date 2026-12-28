import { Button } from '@mui/material';
import { Heavy0371 } from '../barrel-components';

export interface StackedBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedBackButton({ label = 'StackedBackButton', onAction }: StackedBackButtonProps) {
  return (
    <>
      <Heavy0371 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
