import { Typography } from '@mui/material';

export interface PrimarySubtitleProps {
  text?: string;
}

export function PrimarySubtitle({ text = 'PrimarySubtitle' }: PrimarySubtitleProps) {
  return <Typography>{text}</Typography>;
}
