import { Typography } from '@mui/material';

export interface LargeEyebrowProps {
  text?: string;
}

export function LargeEyebrow({ text = 'LargeEyebrow' }: LargeEyebrowProps) {
  return <Typography>{text}</Typography>;
}
