import { Box, Flex, Text, UnstyledButton } from '@mantine/core';
import { useMemo } from 'react';

import { getTagColor } from './colors';

export const tagKey = (type: string) => type.toLowerCase();

function countTags(items: { types: string[] }[]) {
  const counts = new Map<string, { label: string; count: number }>();
  items.forEach((item) =>
    item.types.forEach((type) => {
      const entry = counts.get(tagKey(type));
      if (entry) entry.count++;
      else counts.set(tagKey(type), { label: type, count: 1 });
    })
  );
  return [...counts.entries()].sort((a, b) => b[1].count - a[1].count);
}

function TagChip({
  color,
  label,
  count,
  active,
  onClick,
}: {
  color: string;
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <UnstyledButton
      onClick={onClick}
      fz={13}
      px={9}
      py={2}
      style={{
        borderRadius: 999,
        border: `1px solid ${active ? color : 'var(--mantine-color-default-border)'}`,
        background: active
          ? `color-mix(in srgb, ${color} 25%, transparent)`
          : 'var(--mantine-color-default)',
        display: 'flex',
        alignItems: 'center',
        gap: 6,
      }}
    >
      <Box w={7} h={7} bdrs="50%" bg={color} />
      {label}
      <Text span size="xs" c="var(--mantine-color-dimmed)">
        {count}
      </Text>
    </UnstyledButton>
  );
}

export default function TagFilters({
  items,
  filter,
  setFilter,
}: {
  items: { types: string[] }[];
  filter: string;
  setFilter: (filter: string) => void;
}) {
  const tags = useMemo(() => countTags(items), [items]);
  return (
    <Flex wrap="wrap" gap={6}>
      {tags.map(([key, { label, count }]) => (
        <TagChip
          key={key}
          color={getTagColor(key)}
          label={label}
          count={count}
          active={filter === key}
          onClick={() => setFilter(filter === key ? '' : key)}
        />
      ))}
    </Flex>
  );
}
