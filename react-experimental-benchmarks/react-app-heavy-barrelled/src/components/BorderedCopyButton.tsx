import { Button } from '@mui/material';
import { Heavy0347 } from '../barrel-components';

export interface BorderedCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedCopyButton({ label = 'BorderedCopyButton', onAction }: BorderedCopyButtonProps) {
  return (
    <>
      <Heavy0347 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
