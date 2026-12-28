import { Button } from '@mui/material';
import { Heavy0301 } from '../barrel-components';

export interface DenseDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseDeleteButton({ label = 'DenseDeleteButton', onAction }: DenseDeleteButtonProps) {
  return (
    <>
      <Heavy0301 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
