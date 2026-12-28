import { Chip } from '@mui/material';
import { Heavy0317 } from '../barrel-components';

export interface InlineCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineCityChip({ label = 'InlineCityChip', onDelete }: InlineCityChipProps) {
  return (
    <>
      <Heavy0317 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}
