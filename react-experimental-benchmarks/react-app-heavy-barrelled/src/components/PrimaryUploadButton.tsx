import { Button } from '@mui/material';
import { Heavy0446 } from '../barrel-components';

export interface PrimaryUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryUploadButton({ label = 'PrimaryUploadButton', onAction }: PrimaryUploadButtonProps) {
  return (
    <>
      <Heavy0446 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
