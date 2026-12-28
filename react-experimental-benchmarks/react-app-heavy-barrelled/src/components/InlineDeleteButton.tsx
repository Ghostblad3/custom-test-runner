import { Button } from '@mui/material';
import { Heavy0063 } from '../barrel-components';

export interface InlineDeleteButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineDeleteButton({ label = 'InlineDeleteButton', onAction }: InlineDeleteButtonProps) {
  return (
    <>
      <Heavy0063 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
