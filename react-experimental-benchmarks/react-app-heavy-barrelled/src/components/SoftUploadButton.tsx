import { Button } from '@mui/material';
import { Heavy0012 } from '../barrel-components';

export interface SoftUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SoftUploadButton({ label = 'SoftUploadButton', onAction }: SoftUploadButtonProps) {
  return (
    <>
      <Heavy0012 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
