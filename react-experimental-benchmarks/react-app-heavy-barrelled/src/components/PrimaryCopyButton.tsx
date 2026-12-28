import { Button } from '@mui/material';
import { Heavy0096 } from '../barrel-components';

export interface PrimaryCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryCopyButton({ label = 'PrimaryCopyButton', onAction }: PrimaryCopyButtonProps) {
  return (
    <>
      <Heavy0096 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
