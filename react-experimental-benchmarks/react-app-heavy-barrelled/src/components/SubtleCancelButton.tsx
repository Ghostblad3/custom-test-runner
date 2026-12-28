import { Button } from '@mui/material';
import { Heavy0717 } from '../barrel-components';

export interface SubtleCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleCancelButton({ label = 'SubtleCancelButton', onAction }: SubtleCancelButtonProps) {
  return (
    <>
      <Heavy0717 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
