import { Button } from '@mui/material';
import { Heavy0120 } from '../barrel-components';

export interface SoftLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftLoginButton({ label = 'SoftLoginButton', onAction }: SoftLoginButtonProps) {
  return (
    <>
      <Heavy0120 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
