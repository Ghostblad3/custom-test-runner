import { Button } from '@mui/material';
import { Heavy0809 } from '../barrel-components';

export interface DenseCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseCancelButton({ label = 'DenseCancelButton', onAction }: DenseCancelButtonProps) {
  return (
    <>
      <Heavy0809 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
