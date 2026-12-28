import { Typography } from '@mui/material';

export interface SubtleEyebrowProps {
  text?: string;
}

export function SubtleEyebrow({ text = 'SubtleEyebrow' }: SubtleEyebrowProps) {
  return <Typography>{text}</Typography>;
}
