import { Button } from '@mui/material';
import { Heavy0674 } from '../barrel-components';

export interface SoftNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftNextButton({ label = 'SoftNextButton', onAction }: SoftNextButtonProps) {
  return (
    <>
      <Heavy0674 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
