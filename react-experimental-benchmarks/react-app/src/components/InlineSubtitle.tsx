import { Typography } from '@mui/material';

export interface InlineSubtitleProps {
  text?: string;
}

export function InlineSubtitle({ text = 'InlineSubtitle' }: InlineSubtitleProps) {
  return <Typography>{text}</Typography>;
}
