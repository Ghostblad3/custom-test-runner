import { Button } from '@mui/material';
import { Heavy0800 } from '../barrel-components';

export interface PrimaryNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryNextButton({ label = 'PrimaryNextButton', onAction }: PrimaryNextButtonProps) {
  return (
    <>
      <Heavy0800 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
