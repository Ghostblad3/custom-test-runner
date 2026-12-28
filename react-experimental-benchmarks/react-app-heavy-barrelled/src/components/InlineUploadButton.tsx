import { Button } from '@mui/material';
import { Heavy0052 } from '../barrel-components';

export interface InlineUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineUploadButton({ label = 'InlineUploadButton', onAction }: InlineUploadButtonProps) {
  return (
    <>
      <Heavy0052 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
