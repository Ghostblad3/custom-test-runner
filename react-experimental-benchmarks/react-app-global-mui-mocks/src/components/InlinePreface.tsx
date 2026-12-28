import { Typography } from '@mui/material';

export interface InlinePrefaceProps {
  text?: string;
}

export function InlinePreface({ text = 'InlinePreface' }: InlinePrefaceProps) {
  return <Typography>{text}</Typography>;
}
