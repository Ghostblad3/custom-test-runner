import { Button } from '@mui/material';
import { Heavy0118 } from '../barrel-components';

export interface SoftSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftSubmitButton({ label = 'SoftSubmitButton', onAction }: SoftSubmitButtonProps) {
  return (
    <>
      <Heavy0118 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
