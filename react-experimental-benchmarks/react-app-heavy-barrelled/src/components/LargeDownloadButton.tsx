import { Button } from '@mui/material';
import { Heavy0557 } from '../barrel-components';

export interface LargeDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeDownloadButton({ label = 'LargeDownloadButton', onAction }: LargeDownloadButtonProps) {
  return (
    <>
      <Heavy0557 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
