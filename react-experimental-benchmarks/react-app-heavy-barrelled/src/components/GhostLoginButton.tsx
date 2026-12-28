import { Button } from '@mui/material';
import { Heavy0356 } from '../barrel-components';

export interface GhostLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostLoginButton({ label = 'GhostLoginButton', onAction }: GhostLoginButtonProps) {
  return (
    <>
      <Heavy0356 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
