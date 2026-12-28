import { Typography } from '@mui/material';

export interface InlineTaglineProps {
  text?: string;
}

export function InlineTagline({ text = 'InlineTagline' }: InlineTaglineProps) {
  return <Typography>{text}</Typography>;
}
