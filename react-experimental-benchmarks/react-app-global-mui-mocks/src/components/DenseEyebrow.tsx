import { Typography } from '@mui/material';

export interface DenseEyebrowProps {
  text?: string;
}

export function DenseEyebrow({ text = 'DenseEyebrow' }: DenseEyebrowProps) {
  return <Typography>{text}</Typography>;
}
