import { Button } from '@mui/material';
import { Heavy0454 } from '../barrel-components';

export interface CompactCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactCopyButton({ label = 'CompactCopyButton', onAction }: CompactCopyButtonProps) {
  return (
    <>
      <Heavy0454 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
