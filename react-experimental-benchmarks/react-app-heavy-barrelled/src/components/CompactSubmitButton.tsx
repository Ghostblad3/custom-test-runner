import { Button } from '@mui/material';
import { Heavy0873 } from '../barrel-components';

export interface CompactSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactSubmitButton({ label = 'CompactSubmitButton', onAction }: CompactSubmitButtonProps) {
  return (
    <>
      <Heavy0873 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
