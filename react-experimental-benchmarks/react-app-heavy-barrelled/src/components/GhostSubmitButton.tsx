import { Button } from '@mui/material';
import { Heavy0611 } from '../barrel-components';

export interface GhostSubmitButtonProps {
  label?: string;
  onAction?: () => void;
}

export function GhostSubmitButton({ label = 'GhostSubmitButton', onAction }: GhostSubmitButtonProps) {
  return (
    <>
      <Heavy0611 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
