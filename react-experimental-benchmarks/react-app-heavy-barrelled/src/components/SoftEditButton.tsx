import { Button } from '@mui/material';
import { Heavy0361 } from '../barrel-components';

export interface SoftEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftEditButton({ label = 'SoftEditButton', onAction }: SoftEditButtonProps) {
  return (
    <>
      <Heavy0361 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
