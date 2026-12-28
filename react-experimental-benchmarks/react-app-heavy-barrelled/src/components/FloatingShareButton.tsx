import { Button } from '@mui/material';
import { Heavy0620 } from '../barrel-components';

export interface FloatingShareButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingShareButton({ label = 'FloatingShareButton', onAction }: FloatingShareButtonProps) {
  return (
    <>
      <Heavy0620 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
