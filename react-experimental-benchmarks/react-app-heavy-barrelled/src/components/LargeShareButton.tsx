import { Button } from '@mui/material';
import { Heavy0967 } from '../barrel-components';

export interface LargeShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeShareButton({ label = 'LargeShareButton', onAction }: LargeShareButtonProps) {
  return (
    <>
      <Heavy0967 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
