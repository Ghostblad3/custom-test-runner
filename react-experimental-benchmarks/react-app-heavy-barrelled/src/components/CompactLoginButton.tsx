import { Button } from '@mui/material';
import { Heavy0452 } from '../barrel-components';

export interface CompactLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactLoginButton({ label = 'CompactLoginButton', onAction }: CompactLoginButtonProps) {
  return (
    <>
      <Heavy0452 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
