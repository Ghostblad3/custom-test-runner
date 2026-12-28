import { Button } from '@mui/material';
import { Heavy0255 } from '../barrel-components';

export interface SoftCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftCopyButton({ label = 'SoftCopyButton', onAction }: SoftCopyButtonProps) {
  return (
    <>
      <Heavy0255 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
