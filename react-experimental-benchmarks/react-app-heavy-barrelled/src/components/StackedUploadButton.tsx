import { Button } from '@mui/material';
import { Heavy0497 } from '../barrel-components';

export interface StackedUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function StackedUploadButton({ label = 'StackedUploadButton', onAction }: StackedUploadButtonProps) {
  return (
    <>
      <Heavy0497 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
