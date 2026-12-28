import { Button } from '@mui/material';

export interface SubtleUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function SubtleUploadButton({ label = 'SubtleUploadButton', onAction }: SubtleUploadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
