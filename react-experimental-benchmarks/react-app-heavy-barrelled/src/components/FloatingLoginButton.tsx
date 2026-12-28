import { Button } from '@mui/material';
import { Heavy0588 } from '../barrel-components';

export interface FloatingLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingLoginButton({ label = 'FloatingLoginButton', onAction }: FloatingLoginButtonProps) {
  return (
    <>
      <Heavy0588 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
