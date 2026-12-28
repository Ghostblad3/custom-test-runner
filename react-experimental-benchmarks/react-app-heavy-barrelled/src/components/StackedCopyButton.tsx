import { Button } from '@mui/material';
import { Heavy0094 } from '../barrel-components';

export interface StackedCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedCopyButton({ label = 'StackedCopyButton', onAction }: StackedCopyButtonProps) {
  return (
    <>
      <Heavy0094 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
