import { Button } from '@mui/material';
import { Heavy0024 } from '../barrel-components';

export interface DenseSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseSubmitButton({ label = 'DenseSubmitButton', onAction }: DenseSubmitButtonProps) {
  return (
    <>
      <Heavy0024 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
