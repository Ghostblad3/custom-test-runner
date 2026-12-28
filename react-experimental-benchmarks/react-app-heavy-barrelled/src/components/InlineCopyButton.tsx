import { Button } from '@mui/material';
import { Heavy0801 } from '../barrel-components';

export interface InlineCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineCopyButton({ label = 'InlineCopyButton', onAction }: InlineCopyButtonProps) {
  return (
    <>
      <Heavy0801 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
