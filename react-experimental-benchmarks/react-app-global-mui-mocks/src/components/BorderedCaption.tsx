import { Typography } from '@mui/material';

export interface BorderedCaptionProps {
  text?: string;
}

export function BorderedCaption({ text = 'BorderedCaption' }: BorderedCaptionProps) {
  return <Typography>{text}</Typography>;
}
