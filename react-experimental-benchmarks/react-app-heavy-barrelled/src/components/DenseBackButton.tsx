import { Button } from '@mui/material';
import { Heavy0136 } from '../barrel-components';

export interface DenseBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseBackButton({ label = 'DenseBackButton', onAction }: DenseBackButtonProps) {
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
