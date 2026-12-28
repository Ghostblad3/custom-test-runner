import { Button } from '@mui/material';
import { Heavy0749 } from '../barrel-components';

export interface CompactDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactDownloadButton({ label = 'CompactDownloadButton', onAction }: CompactDownloadButtonProps) {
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
