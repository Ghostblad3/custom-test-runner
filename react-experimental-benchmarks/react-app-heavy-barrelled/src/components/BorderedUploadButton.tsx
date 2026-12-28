import { Button } from '@mui/material';
import { Heavy0826 } from '../barrel-components';

export interface BorderedUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedUploadButton({ label = 'BorderedUploadButton', onAction }: BorderedUploadButtonProps) {
  return (
    <>
      <Heavy0826 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
