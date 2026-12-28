import { Button } from '@mui/material';
import { Heavy0497 } from '../barrel-components';

export interface DenseEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseEditButton({ label = 'DenseEditButton', onAction }: DenseEditButtonProps) {
  return (
    <>
      <Heavy0497 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
