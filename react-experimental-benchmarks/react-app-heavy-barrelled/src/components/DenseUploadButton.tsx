import { Button } from '@mui/material';
import { Heavy0913 } from '../barrel-components';

export interface DenseUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseUploadButton({ label = 'DenseUploadButton', onAction }: DenseUploadButtonProps) {
  return (
    <>
      <Heavy0913 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
