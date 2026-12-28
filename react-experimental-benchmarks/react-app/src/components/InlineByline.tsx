import { Typography } from '@mui/material';

export interface InlineBylineProps {
  text?: string;
}

export function InlineByline({ text = 'InlineByline' }: InlineBylineProps) {
  return <Typography>{text}</Typography>;
}
