import { Button } from '@mui/material';
import { Heavy0356 } from '../barrel-components';

export interface FloatingDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingDeleteButton({ label = 'FloatingDeleteButton', onAction }: FloatingDeleteButtonProps) {
  return (
    <>
      <Heavy0356 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
