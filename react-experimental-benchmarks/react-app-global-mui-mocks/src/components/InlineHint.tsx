import { Typography } from '@mui/material';

export interface InlineHintProps {
  text?: string;
}

export function InlineHint({ text = 'InlineHint' }: InlineHintProps) {
  return <Typography>{text}</Typography>;
}
