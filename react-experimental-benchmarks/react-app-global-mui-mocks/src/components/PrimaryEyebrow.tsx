import { Typography } from '@mui/material';

export interface PrimaryEyebrowProps {
  text?: string;
}

export function PrimaryEyebrow({ text = 'PrimaryEyebrow' }: PrimaryEyebrowProps) {
  return <Typography>{text}</Typography>;
}
