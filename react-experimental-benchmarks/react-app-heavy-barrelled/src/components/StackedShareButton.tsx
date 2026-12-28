import { Button } from '@mui/material';
import { Heavy0692 } from '../barrel-components';

export interface StackedShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedShareButton({ label = 'StackedShareButton', onAction }: StackedShareButtonProps) {
  return (
    <>
      <Heavy0692 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
