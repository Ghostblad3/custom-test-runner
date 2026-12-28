import { Button } from '@mui/material';
import { Heavy0057 } from '../barrel-components';

export interface LargeDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeDeleteButton({ label = 'LargeDeleteButton', onAction }: LargeDeleteButtonProps) {
  return (
    <>
      <Heavy0057 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
