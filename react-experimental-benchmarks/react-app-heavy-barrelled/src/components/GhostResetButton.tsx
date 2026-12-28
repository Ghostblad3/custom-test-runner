import { Button } from '@mui/material';
import { Heavy0965 } from '../barrel-components';

export interface GhostResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostResetButton({ label = 'GhostResetButton', onAction }: GhostResetButtonProps) {
  return (
    <>
      <Heavy0965 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
