import { Typography } from '@mui/material';

export interface InlineOverlineProps {
  text?: string;
}

export function InlineOverline({ text = 'InlineOverline' }: InlineOverlineProps) {
  return <Typography>{text}</Typography>;
}
