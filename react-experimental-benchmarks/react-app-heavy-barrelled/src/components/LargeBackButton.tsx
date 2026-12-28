import { Button } from '@mui/material';
import { Heavy0737 } from '../barrel-components';

export interface LargeBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeBackButton({ label = 'LargeBackButton', onAction }: LargeBackButtonProps) {
  return (
    <>
      <Heavy0737 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
