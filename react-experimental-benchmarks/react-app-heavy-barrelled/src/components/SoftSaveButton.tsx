import { Button } from '@mui/material';
import { Heavy0323 } from '../barrel-components';

export interface SoftSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftSaveButton({ label = 'SoftSaveButton', onAction }: SoftSaveButtonProps) {
  return (
    <>
      <Heavy0323 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
