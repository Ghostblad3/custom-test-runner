import { Button } from '@mui/material';
import { Heavy0749 } from '../barrel-components';

export interface GhostUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostUploadButton({ label = 'GhostUploadButton', onAction }: GhostUploadButtonProps) {
  return (
    <>
      <Heavy0749 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
