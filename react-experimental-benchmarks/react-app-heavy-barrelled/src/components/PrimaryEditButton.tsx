import { Button } from '@mui/material';
import { Heavy0225 } from '../barrel-components';

export interface PrimaryEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryEditButton({ label = 'PrimaryEditButton', onAction }: PrimaryEditButtonProps) {
  return (
    <>
      <Heavy0225 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
