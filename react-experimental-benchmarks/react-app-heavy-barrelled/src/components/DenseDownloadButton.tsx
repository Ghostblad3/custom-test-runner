import { Button } from '@mui/material';
import { Heavy0197 } from '../barrel-components';

export interface DenseDownloadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function DenseDownloadButton({ label = 'DenseDownloadButton', onAction }: DenseDownloadButtonProps) {
  return (
    <>
      <Heavy0197 />
      {(
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  )}
    </>
  );
}
