import { Button } from '@mui/material';
import { Heavy0066 } from '../barrel-components';

export interface GhostDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostDeleteButton({ label = 'GhostDeleteButton', onAction }: GhostDeleteButtonProps) {
  return (
    <>
      <Heavy0066 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
