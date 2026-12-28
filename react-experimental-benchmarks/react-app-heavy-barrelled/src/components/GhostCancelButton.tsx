import { Button } from '@mui/material';
import { Heavy0572 } from '../barrel-components';

export interface GhostCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostCancelButton({ label = 'GhostCancelButton', onAction }: GhostCancelButtonProps) {
  return (
    <>
      <Heavy0572 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
