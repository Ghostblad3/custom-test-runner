import { Button } from '@mui/material';
import { Heavy0969 } from '../barrel-components';

export interface FloatingBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingBackButton({ label = 'FloatingBackButton', onAction }: FloatingBackButtonProps) {
  return (
    <>
      <Heavy0969 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
