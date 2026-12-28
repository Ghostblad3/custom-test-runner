import { Button } from '@mui/material';
import { Heavy0202 } from '../barrel-components';

export interface InlineEditButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineEditButton({ label = 'InlineEditButton', onAction }: InlineEditButtonProps) {
  return (
    <>
      <Heavy0202 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
