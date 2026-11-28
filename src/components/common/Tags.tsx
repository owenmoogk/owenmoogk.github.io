import { Box, Flex } from '@mantine/core';

const TAG_COLORS: Record<string, string> = {
  solidworks: '#B24C63',
  python: '#53B3CB',
  altium: '#F08A4B',
  javascript: '#DBD56E',
  react: '#02b875',
  django: '#4B92DB',
  typescript: '#4B92DB',
};

const DEFAULT_COLOR = 'grey';

function getTagColor(type: string) {
  const key = type.toLowerCase().replace(/[^a-z]/gi, '');
  return TAG_COLORS[key] ?? DEFAULT_COLOR;
}

export default function Tag(props: { type: string }) {
  const type = props.type;
  const color = getTagColor(type);
  return (
    <Flex bdrs={10} pr={5} bd={`2px solid ${color}`}>
      <Box h={15} w={15} bdrs="50%" m={5} bg={color} />
      {type}
    </Flex>
  );
}
