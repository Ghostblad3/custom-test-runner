import { Button } from '@mui/material';
import { Heavy0124 } from '../barrel-components';

export interface SubtleEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleEditButton({ label = 'SubtleEditButton', onAction }: SubtleEditButtonProps) {
  return (
    <>
      <Heavy0124 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
