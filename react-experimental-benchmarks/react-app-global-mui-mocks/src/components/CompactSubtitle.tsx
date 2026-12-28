import { Typography } from '@mui/material';

export interface CompactSubtitleProps {
  text?: string;
}

export function CompactSubtitle({ text = 'CompactSubtitle' }: CompactSubtitleProps) {
  return <Typography>{text}</Typography>;
}
