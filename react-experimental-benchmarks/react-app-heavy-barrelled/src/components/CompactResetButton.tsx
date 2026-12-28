import { Button } from '@mui/material';
import { Heavy0140 } from '../barrel-components';

export interface CompactResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactResetButton({ label = 'CompactResetButton', onAction }: CompactResetButtonProps) {
  return (
    <>
      <Heavy0140 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
