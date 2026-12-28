import { Button } from '@mui/material';

export interface InlineUploadButtonProps {
  label?: string;
  onAction?: () => void;
}

export function InlineUploadButton({ label = 'InlineUploadButton', onAction }: InlineUploadButtonProps) {
  return (
    <Button variant="outlined" onClick={() => onAction?.()}>
      {label}
    </Button>
  );
}
