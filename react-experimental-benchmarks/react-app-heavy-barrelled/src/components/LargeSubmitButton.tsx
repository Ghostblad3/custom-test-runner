import { Button } from '@mui/material';
import { Heavy0715 } from '../barrel-components';

export interface LargeSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeSubmitButton({ label = 'LargeSubmitButton', onAction }: LargeSubmitButtonProps) {
  return (
    <>
      <Heavy0715 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
