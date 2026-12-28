import { Chip } from '@mui/material';
import { Heavy0366 } from '../barrel-components';

export interface CompactSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactSkillChip({ label = 'CompactSkillChip', onDelete }: CompactSkillChipProps) {
  return (
    <>
      <Heavy0366 />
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
