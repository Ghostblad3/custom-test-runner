import { Button } from '@mui/material';
import { Heavy0532 } from '../barrel-components';

export interface DenseNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseNextButton({ label = 'DenseNextButton', onAction }: DenseNextButtonProps) {
  return (
    <>
      <Heavy0532 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
