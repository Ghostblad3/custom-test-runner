import { Button } from '@mui/material';
import { Heavy0426 } from '../barrel-components';

export interface CompactCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactCancelButton({ label = 'CompactCancelButton', onAction }: CompactCancelButtonProps) {
  return (
    <>
      <Heavy0426 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
