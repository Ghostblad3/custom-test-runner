import { Button } from '@mui/material';
import { Heavy0198 } from '../barrel-components';

export interface InlineSaveButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineSaveButton({ label = 'InlineSaveButton', onAction }: InlineSaveButtonProps) {
  return (
    <>
      <Heavy0198 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
