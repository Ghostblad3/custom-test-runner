import { Button } from '@mui/material';
import { Heavy0052 } from '../barrel-components';

export interface SubtleLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleLoginButton({ label = 'SubtleLoginButton', onAction }: SubtleLoginButtonProps) {
  return (
    <>
      <Heavy0052 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
