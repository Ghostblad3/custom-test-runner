import { Button } from '@mui/material';
import { Heavy0179 } from '../barrel-components';

export interface DenseLoginButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseLoginButton({ label = 'DenseLoginButton', onAction }: DenseLoginButtonProps) {
  return (
    <>
      <Heavy0179 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
