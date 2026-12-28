import { Button } from '@mui/material';
import { Heavy0712 } from '../barrel-components';

export interface StackedNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedNextButton({ label = 'StackedNextButton', onAction }: StackedNextButtonProps) {
  return (
    <>
      <Heavy0712 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
