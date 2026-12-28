import { Button } from '@mui/material';
import { Heavy0142 } from '../barrel-components';

export interface GhostLogoutButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostLogoutButton({ label = 'GhostLogoutButton', onAction }: GhostLogoutButtonProps) {
  return (
    <>
      <Heavy0142 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
