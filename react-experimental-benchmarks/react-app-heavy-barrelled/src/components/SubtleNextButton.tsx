import { Button } from '@mui/material';
import { Heavy0589 } from '../barrel-components';

export interface SubtleNextButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleNextButton({ label = 'SubtleNextButton', onAction }: SubtleNextButtonProps) {
  return (
    <>
      <Heavy0589 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
