import { Button } from '@mui/material';
import { Heavy0167 } from '../barrel-components';

export interface BorderedShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function BorderedShareButton({ label = 'BorderedShareButton', onAction }: BorderedShareButtonProps) {
  return (
    <>
      <Heavy0167 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
