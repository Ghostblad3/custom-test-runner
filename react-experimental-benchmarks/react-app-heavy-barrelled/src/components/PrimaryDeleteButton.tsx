import { Button } from '@mui/material';
import { Heavy0669 } from '../barrel-components';

export interface PrimaryDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryDeleteButton({ label = 'PrimaryDeleteButton', onAction }: PrimaryDeleteButtonProps) {
  return (
    <>
      <Heavy0669 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
