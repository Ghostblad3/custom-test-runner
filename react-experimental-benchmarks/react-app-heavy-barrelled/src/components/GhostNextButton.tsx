import { Button } from '@mui/material';
import { Heavy0968 } from '../barrel-components';

export interface GhostNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostNextButton({ label = 'GhostNextButton', onAction }: GhostNextButtonProps) {
  return (
    <>
      <Heavy0968 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
