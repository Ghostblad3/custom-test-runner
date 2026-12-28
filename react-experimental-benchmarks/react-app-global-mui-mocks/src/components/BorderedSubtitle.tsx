import { Typography } from '@mui/material';

export interface BorderedSubtitleProps {
  text?: string;
}

export function BorderedSubtitle({ text = 'BorderedSubtitle' }: BorderedSubtitleProps) {
  return <Typography>{text}</Typography>;
}
