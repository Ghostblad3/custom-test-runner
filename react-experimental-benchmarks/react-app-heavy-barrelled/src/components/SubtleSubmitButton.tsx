import { Button } from '@mui/material';
import { Heavy0305 } from '../barrel-components';

export interface SubtleSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleSubmitButton({ label = 'SubtleSubmitButton', onAction }: SubtleSubmitButtonProps) {
  return (
    <>
      <Heavy0305 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
