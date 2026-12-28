import { Button } from '@mui/material';
import { Heavy0550 } from '../barrel-components';

export interface InlineNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineNextButton({ label = 'InlineNextButton', onAction }: InlineNextButtonProps) {
  return (
    <>
      <Heavy0550 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
