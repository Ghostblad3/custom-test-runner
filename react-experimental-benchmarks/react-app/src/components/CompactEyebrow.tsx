import { Typography } from '@mui/material';

export interface CompactEyebrowProps {
  text?: string;
}

export function CompactEyebrow({ text = 'CompactEyebrow' }: CompactEyebrowProps) {
  return <Typography>{text}</Typography>;
}
