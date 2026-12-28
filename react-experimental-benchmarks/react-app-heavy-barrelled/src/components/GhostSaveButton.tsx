import { Button } from '@mui/material';
import { Heavy0157 } from '../barrel-components';

export interface GhostSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostSaveButton({ label = 'GhostSaveButton', onAction }: GhostSaveButtonProps) {
  return (
    <>
      <Heavy0157 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
