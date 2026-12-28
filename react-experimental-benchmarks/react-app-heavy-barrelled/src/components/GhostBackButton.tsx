import { Button } from '@mui/material';
import { Heavy0638 } from '../barrel-components';

export interface GhostBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostBackButton({ label = 'GhostBackButton', onAction }: GhostBackButtonProps) {
  return (
    <>
      <Heavy0638 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
