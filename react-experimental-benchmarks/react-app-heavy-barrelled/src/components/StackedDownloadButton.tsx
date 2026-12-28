import { Button } from '@mui/material';
import { Heavy0850 } from '../barrel-components';

export interface StackedDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedDownloadButton({ label = 'StackedDownloadButton', onAction }: StackedDownloadButtonProps) {
  return (
    <>
      <Heavy0850 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
