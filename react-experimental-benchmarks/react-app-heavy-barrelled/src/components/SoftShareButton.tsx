import { Button } from '@mui/material';
import { Heavy0527 } from '../barrel-components';

export interface SoftShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftShareButton({ label = 'SoftShareButton', onAction }: SoftShareButtonProps) {
  return (
    <>
      <Heavy0527 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
