import { Button } from '@mui/material';
import { Heavy0751 } from '../barrel-components';

export interface GhostCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostCopyButton({ label = 'GhostCopyButton', onAction }: GhostCopyButtonProps) {
  return (
    <>
      <Heavy0751 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
