import { Button } from '@mui/material';
import { Heavy0061 } from '../barrel-components';

export interface LargeResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeResetButton({ label = 'LargeResetButton', onAction }: LargeResetButtonProps) {
  return (
    <>
      <Heavy0061 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
