import { Button } from '@mui/material';
import { Heavy0160 } from '../barrel-components';

export interface GhostDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostDownloadButton({ label = 'GhostDownloadButton', onAction }: GhostDownloadButtonProps) {
  return (
    <>
      <Heavy0160 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
