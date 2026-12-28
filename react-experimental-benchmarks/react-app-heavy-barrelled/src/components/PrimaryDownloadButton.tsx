import { Button } from '@mui/material';
import { Heavy0132 } from '../barrel-components';

export interface PrimaryDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function PrimaryDownloadButton({ label = 'PrimaryDownloadButton', onAction }: PrimaryDownloadButtonProps) {
  return (
    <>
      <Heavy0132 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
