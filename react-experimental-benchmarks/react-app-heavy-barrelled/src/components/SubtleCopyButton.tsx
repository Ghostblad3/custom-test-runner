import { Button } from '@mui/material';
import { Heavy0127 } from '../barrel-components';

export interface SubtleCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleCopyButton({ label = 'SubtleCopyButton', onAction }: SubtleCopyButtonProps) {
  return (
    <>
      <Heavy0127 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
