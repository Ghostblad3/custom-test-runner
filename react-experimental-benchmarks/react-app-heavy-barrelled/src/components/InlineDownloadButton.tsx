import { Button } from '@mui/material';
import { Heavy0843 } from '../barrel-components';

export interface InlineDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineDownloadButton({ label = 'InlineDownloadButton', onAction }: InlineDownloadButtonProps) {
  return (
    <>
      <Heavy0843 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
