import { Button } from '@mui/material';
import { Heavy0066 } from '../barrel-components';

export interface InlineBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineBackButton({ label = 'InlineBackButton', onAction }: InlineBackButtonProps) {
  return (
    <>
      <Heavy0066 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
