import { Button } from '@mui/material';
import { Heavy0079 } from '../barrel-components';

export interface SoftCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftCancelButton({ label = 'SoftCancelButton', onAction }: SoftCancelButtonProps) {
  return (
    <>
      <Heavy0079 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
