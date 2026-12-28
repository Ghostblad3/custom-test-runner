import { Button } from '@mui/material';
import { Heavy0109 } from '../barrel-components';

export interface GhostShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostShareButton({ label = 'GhostShareButton', onAction }: GhostShareButtonProps) {
  return (
    <>
      <Heavy0109 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
