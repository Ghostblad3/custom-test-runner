import { Button } from '@mui/material';
import { Heavy0550 } from '../barrel-components';

export interface PrimaryCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryCancelButton({ label = 'PrimaryCancelButton', onAction }: PrimaryCancelButtonProps) {
  return (
    <>
      <Heavy0550 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
