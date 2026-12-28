import { Button } from '@mui/material';
import { Heavy0710 } from '../barrel-components';

export interface PrimaryLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryLoginButton({ label = 'PrimaryLoginButton', onAction }: PrimaryLoginButtonProps) {
  return (
    <>
      <Heavy0710 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
