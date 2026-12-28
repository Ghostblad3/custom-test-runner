import { Chip } from '@mui/material';

export interface BorderedLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedLabelChip({ label = 'BorderedLabelChip', onDelete }: BorderedLabelChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
