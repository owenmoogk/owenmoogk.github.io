import { Box, Flex, Image, Text, TextInput, Tooltip } from '@mantine/core';
import { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { FiSearch } from 'react-icons/fi';
import { Link } from 'react-router-dom';

import data from '../../api/projects.json';
import { getTagColor } from '../common/colors';
import TagFilters, { tagKey } from '../common/TagFilters';
import type { Project } from '@api/projects';

const projectData = data as Project[];
const DIMMED = 'var(--mantine-color-dimmed)';

function yearOf(project: Project) {
  const year = new Date(project.date).getFullYear();
  return Number.isNaN(year) ? 'Undated' : String(year);
}

function shortDate(project: Project) {
  const date = new Date(project.date);
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function groupByYear(projects: Project[]) {
  const groups = new Map<string, Project[]>();
  projects.forEach((project) => {
    const year = yearOf(project);
    groups.set(year, [...(groups.get(year) ?? []), project]);
  });
  return [...groups.entries()];
}

function TagPills({ types }: { types: string[] }) {
  return (
    <Flex gap={6} wrap="wrap">
      {types.map((type) => (
        <Text
          key={type}
          span
          size="xs"
          px={7}
          py={1}
          style={{
            borderRadius: 4,
            border: `1px solid color-mix(in srgb, ${getTagColor(type)} 60%, transparent)`,
            whiteSpace: 'nowrap',
          }}
        >
          {type}
        </Text>
      ))}
    </Flex>
  );
}

// The project's main.png, or the site favicon (centered, not cropped) when a
// project has no image
function Thumbnail({ name }: { name: string }) {
  const [missing, setMissing] = useState(false);
  return (
    <Image
      src={missing ? '/favicon.svg' : '/assets/projects/' + name + '/main.png'}
      w={96}
      h={64}
      p={missing ? 14 : 0}
      radius="sm"
      fit={missing ? 'contain' : 'cover'}
      bg="var(--mantine-color-default)"
      style={{ flexShrink: 0 }}
      alt=""
      onError={() => setMissing(true)}
    />
  );
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <Link to={'../' + project.name} className="directory-row">
      <Flex gap={16} p={10} align="center">
        <Thumbnail name={project.name} />
        <Box style={{ flex: 1, minWidth: 0 }}>
          <Flex gap={8} align="center" mb={2}>
            <Text fw={600}>{project.title}</Text>
            {project.featured && (
              <Tooltip label="Featured" withArrow>
                <Box c="yellow.5" style={{ display: 'flex' }}>
                  <FaStar size={12} />
                </Box>
              </Tooltip>
            )}
            <Text size="xs" c={DIMMED} ml="auto" style={{ flexShrink: 0 }}>
              {shortDate(project)}
            </Text>
          </Flex>
          <Text size="sm" c={DIMMED} mb={6} lineClamp={2}>
            {project.description}
          </Text>
          <TagPills types={project.types} />
        </Box>
      </Flex>
    </Link>
  );
}

export default function ProjectDirectory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('');

  const query = searchQuery.toLowerCase();
  const projects = projectData.filter(
    (project) =>
      (filter === '' || project.types.some((t) => tagKey(t) === filter)) &&
      (query === '' ||
        project.title.toLowerCase().includes(query) ||
        project.name.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.types.some((t) => tagKey(t).includes(query)))
  );

  return (
    <Box maw={1100} w="100%" className="project-directory">
      <p className="title">Project Directory</p>
      <p className="subtitle">
        All my projects. A lot of them are old, simple or just not worth showing
        off. But we all start somewhere.
      </p>

      <Flex direction="column" gap={10} mt={20} mb={24}>
        <TextInput
          leftSection={<FiSearch />}
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          title="Type to search"
          id="projectSearchBox"
        />
        <TagFilters items={projectData} filter={filter} setFilter={setFilter} />
      </Flex>

      {projects.length === 0 && <Text c={DIMMED}>No matching projects.</Text>}

      {groupByYear(projects).map(([year, items]) => (
        <Flex key={year} gap={24} mb={10} align="flex-start">
          {/* Year in a sticky side column on desktop, as a heading on mobile */}
          <Text
            fw={700}
            fz={18}
            w={50}
            pt={10}
            c={DIMMED}
            visibleFrom="sm"
            style={{ position: 'sticky', top: 80, flexShrink: 0 }}
          >
            {year}
          </Text>
          <Box className="directory-year" style={{ flex: 1, minWidth: 0 }}>
            <Text fw={700} fz={18} c={DIMMED} hiddenFrom="sm" mb={4}>
              {year}
            </Text>
            {items.map((project) => (
              <ProjectRow project={project} key={project.name} />
            ))}
          </Box>
        </Flex>
      ))}
    </Box>
  );
}
