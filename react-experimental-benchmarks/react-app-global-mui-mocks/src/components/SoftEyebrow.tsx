import { Typography } from '@mui/material';

export interface SoftEyebrowProps {
  text?: string;
}

export function SoftEyebrow({ text = 'SoftEyebrow' }: SoftEyebrowProps) {
  return <Typography>{text}</Typography>;
}
