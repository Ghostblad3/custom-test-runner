import { Button } from '@mui/material';
import { Heavy0549 } from '../barrel-components';

export interface CompactEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactEditButton({ label = 'CompactEditButton', onAction }: CompactEditButtonProps) {
  return (
    <>
      <Heavy0549 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
