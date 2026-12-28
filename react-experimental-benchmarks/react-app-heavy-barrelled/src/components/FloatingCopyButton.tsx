import { Button } from '@mui/material';
import { Heavy0842 } from '../barrel-components';

export interface FloatingCopyButtonProps {
  label?: string;
  onAction?: () => void;
}

export function FloatingCopyButton({ label = 'FloatingCopyButton', onAction }: FloatingCopyButtonProps) {
  return (
    <>
      <Heavy0842 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
