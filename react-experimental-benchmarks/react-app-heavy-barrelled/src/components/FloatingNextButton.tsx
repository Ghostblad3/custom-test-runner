import { Button } from '@mui/material';
import { Heavy0557 } from '../barrel-components';

export interface FloatingNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingNextButton({ label = 'FloatingNextButton', onAction }: FloatingNextButtonProps) {
  return (
    <>
      <Heavy0557 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
