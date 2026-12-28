import { Typography } from '@mui/material';

export interface FloatingEyebrowProps {
  text?: string;
}

export function FloatingEyebrow({ text = 'FloatingEyebrow' }: FloatingEyebrowProps) {
  return <Typography>{text}</Typography>;
}
