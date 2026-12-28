import { Button } from '@mui/material';
import { Heavy0237 } from '../barrel-components';

export interface SubtleBackButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleBackButton({ label = 'SubtleBackButton', onAction }: SubtleBackButtonProps) {
  return (
    <>
      <Heavy0237 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
