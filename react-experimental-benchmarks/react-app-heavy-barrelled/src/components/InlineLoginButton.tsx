import { Button } from '@mui/material';
import { Heavy0109 } from '../barrel-components';

export interface InlineLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineLoginButton({ label = 'InlineLoginButton', onAction }: InlineLoginButtonProps) {
  return (
    <>
      <Heavy0109 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
