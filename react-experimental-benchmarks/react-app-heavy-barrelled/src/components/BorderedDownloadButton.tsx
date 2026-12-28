import { Button } from '@mui/material';
import { Heavy0512 } from '../barrel-components';

export interface BorderedDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedDownloadButton({ label = 'BorderedDownloadButton', onAction }: BorderedDownloadButtonProps) {
  return (
    <>
      <Heavy0512 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
