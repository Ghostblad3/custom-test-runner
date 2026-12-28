import { Typography } from '@mui/material';

export interface StackedEyebrowProps {
  text?: string;
}

export function StackedEyebrow({ text = 'StackedEyebrow' }: StackedEyebrowProps) {
  return <Typography>{text}</Typography>;
}
