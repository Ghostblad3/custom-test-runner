import { Button } from '@mui/material';
import { Heavy0568 } from '../barrel-components';

export interface PrimarySubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimarySubmitButton({ label = 'PrimarySubmitButton', onAction }: PrimarySubmitButtonProps) {
  return (
    <>
      <Heavy0568 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
