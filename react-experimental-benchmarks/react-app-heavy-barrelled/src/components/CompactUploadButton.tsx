import { Button } from '@mui/material';
import { Heavy0233 } from '../barrel-components';

export interface CompactUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function CompactUploadButton({ label = 'CompactUploadButton', onAction }: CompactUploadButtonProps) {
  return (
    <>
      <Heavy0233 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
