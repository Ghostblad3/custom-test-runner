import { Button } from '@mui/material';
import { Heavy0788 } from '../barrel-components';

export interface LargeSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeSaveButton({ label = 'LargeSaveButton', onAction }: LargeSaveButtonProps) {
  return (
    <>
      <Heavy0788 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
