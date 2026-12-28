import { Chip } from '@mui/material';

export interface BorderedUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedUserChip({ label = 'BorderedUserChip', onDelete }: BorderedUserChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
