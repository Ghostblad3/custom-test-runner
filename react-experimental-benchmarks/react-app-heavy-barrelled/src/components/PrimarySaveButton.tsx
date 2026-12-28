import { Button } from '@mui/material';
import { Heavy0679 } from '../barrel-components';

export interface PrimarySaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimarySaveButton({ label = 'PrimarySaveButton', onAction }: PrimarySaveButtonProps) {
  return (
    <>
      <Heavy0679 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
