import { Button } from '@mui/material';
import { Heavy0646 } from '../barrel-components';

export interface GhostEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostEditButton({ label = 'GhostEditButton', onAction }: GhostEditButtonProps) {
  return (
    <>
      <Heavy0646 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
