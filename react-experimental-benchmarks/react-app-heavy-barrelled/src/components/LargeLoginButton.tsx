import { Button } from '@mui/material';
import { Heavy0670 } from '../barrel-components';

export interface LargeLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeLoginButton({ label = 'LargeLoginButton', onAction }: LargeLoginButtonProps) {
  return (
    <>
      <Heavy0670 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
