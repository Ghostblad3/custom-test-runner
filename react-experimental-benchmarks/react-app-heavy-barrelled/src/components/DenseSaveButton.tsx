import { Button } from '@mui/material';
import { Heavy0502 } from '../barrel-components';

export interface DenseSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseSaveButton({ label = 'DenseSaveButton', onAction }: DenseSaveButtonProps) {
  return (
    <>
      <Heavy0502 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
