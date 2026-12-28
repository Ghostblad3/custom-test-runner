import { Button } from '@mui/material';
import { Heavy0126 } from '../barrel-components';

export interface LargeNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeNextButton({ label = 'LargeNextButton', onAction }: LargeNextButtonProps) {
  return (
    <>
      <Heavy0126 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
