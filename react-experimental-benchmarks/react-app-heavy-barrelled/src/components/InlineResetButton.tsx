import { Button } from '@mui/material';
import { Heavy0676 } from '../barrel-components';

export interface InlineResetButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineResetButton({ label = 'InlineResetButton', onAction }: InlineResetButtonProps) {
  return (
    <>
      <Heavy0676 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
