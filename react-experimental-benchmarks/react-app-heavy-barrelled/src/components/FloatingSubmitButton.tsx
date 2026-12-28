import { Button } from '@mui/material';
import { Heavy0648 } from '../barrel-components';

export interface FloatingSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingSubmitButton({ label = 'FloatingSubmitButton', onAction }: FloatingSubmitButtonProps) {
  return (
    <>
      <Heavy0648 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
