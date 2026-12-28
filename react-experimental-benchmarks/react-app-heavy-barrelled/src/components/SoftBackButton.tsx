import { Button } from '@mui/material';
import { Heavy0465 } from '../barrel-components';

export interface SoftBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftBackButton({ label = 'SoftBackButton', onAction }: SoftBackButtonProps) {
  return (
    <>
      <Heavy0465 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
