import { Button } from '@mui/material';
import { Heavy0254 } from '../barrel-components';

export interface LargeEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeEditButton({ label = 'LargeEditButton', onAction }: LargeEditButtonProps) {
  return (
    <>
      <Heavy0254 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
