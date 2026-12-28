import { Button } from '@mui/material';
import { Heavy0136 } from '../barrel-components';

export interface LargeCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeCancelButton({ label = 'LargeCancelButton', onAction }: LargeCancelButtonProps) {
  return (
    <>
      <Heavy0136 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
