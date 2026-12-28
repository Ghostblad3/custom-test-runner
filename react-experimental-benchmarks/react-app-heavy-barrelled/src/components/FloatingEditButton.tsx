import { Button } from '@mui/material';
import { Heavy0778 } from '../barrel-components';

export interface FloatingEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingEditButton({ label = 'FloatingEditButton', onAction }: FloatingEditButtonProps) {
  return (
    <>
      <Heavy0778 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
