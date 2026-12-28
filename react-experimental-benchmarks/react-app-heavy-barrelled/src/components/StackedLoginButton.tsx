import { Button } from '@mui/material';
import { Heavy0253 } from '../barrel-components';

export interface StackedLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedLoginButton({ label = 'StackedLoginButton', onAction }: StackedLoginButtonProps) {
  return (
    <>
      <Heavy0253 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
