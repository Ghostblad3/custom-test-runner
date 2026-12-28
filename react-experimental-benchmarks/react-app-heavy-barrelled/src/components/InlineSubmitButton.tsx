import { Button } from '@mui/material';
import { Heavy0164 } from '../barrel-components';

export interface InlineSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineSubmitButton({ label = 'InlineSubmitButton', onAction }: InlineSubmitButtonProps) {
  return (
    <>
      <Heavy0164 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
