import { Button } from '@mui/material';
import { Heavy0914 } from '../barrel-components';

export interface LargeCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function LargeCopyButton({ label = 'LargeCopyButton', onAction }: LargeCopyButtonProps) {
  return (
    <>
      <Heavy0914 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
