import { Button } from '@mui/material';
import { Heavy0302 } from '../barrel-components';

export interface DenseCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseCopyButton({ label = 'DenseCopyButton', onAction }: DenseCopyButtonProps) {
  return (
    <>
      <Heavy0302 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
