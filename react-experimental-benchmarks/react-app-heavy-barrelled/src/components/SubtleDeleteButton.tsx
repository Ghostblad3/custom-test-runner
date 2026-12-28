import { Button } from '@mui/material';
import { Heavy0590 } from '../barrel-components';

export interface SubtleDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleDeleteButton({ label = 'SubtleDeleteButton', onAction }: SubtleDeleteButtonProps) {
  return (
    <>
      <Heavy0590 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
