import { Button } from '@mui/material';
import { Heavy0222 } from '../barrel-components';

export interface InlineCancelButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineCancelButton({ label = 'InlineCancelButton', onAction }: InlineCancelButtonProps) {
  return (
    <>
      <Heavy0222 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
