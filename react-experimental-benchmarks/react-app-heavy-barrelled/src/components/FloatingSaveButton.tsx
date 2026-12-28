import { Button } from '@mui/material';
import { Heavy0198 } from '../barrel-components';

export interface FloatingSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingSaveButton({ label = 'FloatingSaveButton', onAction }: FloatingSaveButtonProps) {
  return (
    <>
      <Heavy0198 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
