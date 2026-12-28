import { Button } from '@mui/material';
import { Heavy0655 } from '../barrel-components';

export interface SubtleSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleSaveButton({ label = 'SubtleSaveButton', onAction }: SubtleSaveButtonProps) {
  return (
    <>
      <Heavy0655 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
