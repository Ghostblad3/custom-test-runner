import { Button } from '@mui/material';
import { Heavy0032 } from '../barrel-components';

export interface FloatingCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingCancelButton({ label = 'FloatingCancelButton', onAction }: FloatingCancelButtonProps) {
  return (
    <>
      <Heavy0032 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
