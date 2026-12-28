import { Typography } from '@mui/material';

export interface InlineEyebrowProps {
  text?: string;
}

export function InlineEyebrow({ text = 'InlineEyebrow' }: InlineEyebrowProps) {
  return <Typography>{text}</Typography>;
}
