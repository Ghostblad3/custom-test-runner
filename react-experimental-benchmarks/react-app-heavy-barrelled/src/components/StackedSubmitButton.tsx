import { Button } from '@mui/material';
import { Heavy0672 } from '../barrel-components';

export interface StackedSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedSubmitButton({ label = 'StackedSubmitButton', onAction }: StackedSubmitButtonProps) {
  return (
    <>
      <Heavy0672 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
