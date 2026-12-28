import { Button } from '@mui/material';
import { Heavy0116 } from '../barrel-components';

export interface SubtleResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleResetButton({ label = 'SubtleResetButton', onAction }: SubtleResetButtonProps) {
  return (
    <>
      <Heavy0116 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
