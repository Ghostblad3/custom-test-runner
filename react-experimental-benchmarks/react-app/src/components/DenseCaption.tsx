import { Typography } from '@mui/material';

export interface DenseCaptionProps {
  text?: string;
}

export function DenseCaption({ text = 'DenseCaption' }: DenseCaptionProps) {
  return <Typography>{text}</Typography>;
}
