import { Button } from '@mui/material';
import { Heavy0351 } from '../barrel-components';

export interface CompactDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactDeleteButton({ label = 'CompactDeleteButton', onAction }: CompactDeleteButtonProps) {
  return (
    <>
      <Heavy0351 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
