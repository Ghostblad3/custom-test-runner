import { Typography } from '@mui/material';

export interface LargeSubtitleProps {
  text?: string;
}

export function LargeSubtitle({ text = 'LargeSubtitle' }: LargeSubtitleProps) {
  return <Typography>{text}</Typography>;
}
