import type { ReactNode } from 'react';
import {
  Avatar,
  Box,
  Group,
  NavLink,
  ScrollArea,
  Stack,
  Text,
  AppShell,
  UnstyledButton,
} from '@mantine/core';
import { NavLink as RouterNavLink, useLocation } from 'react-router-dom';
import { useLogout } from '@/domains/auth';
import { Logo } from '@/components/atoms/Logo';
import { ColorSchemeToggle } from '@/components/atoms/ColorSchemeToggle';

interface AppShellTemplateProps {
  children: ReactNode;
}

interface NavEntry {
  label: string;
  to: string;
  end?: boolean;
}

const WORKSPACE_LINKS: NavEntry[] = [
  { label: 'Dashboard', to: '/', end: true },
  { label: 'Biblioteca', to: '/criativos/biblioteca' },
  { label: 'Meus Criativos', to: '/criativos' },
  { label: 'Brand Kit', to: '/brand-kit' },
];

export function AppShellTemplate({ children }: AppShellTemplateProps) {
  const logout = useLogout();
  const location = useLocation();

  // Editor takes the full main area, hide its own padding via the route page.
  const isEditor = location.pathname.startsWith('/criativos/editor');

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 240, breakpoint: 'sm' }}
      padding={isEditor ? 0 : 'md'}
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Logo size={32} />
          <Group gap="xs">
            <ColorSchemeToggle />
            <UnstyledButton onClick={logout} aria-label="Sair" px="sm">
              <Text size="sm" c="dimmed">
                Sair
              </Text>
            </UnstyledButton>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar>
        <ScrollArea style={{ flex: 1 }} p="xs">
          <Stack gap="xs">
            <Text size="xs" tt="uppercase" c="dimmed" fw={600} px="sm" mt="xs">
              Workspace
            </Text>
            {WORKSPACE_LINKS.map((link) => (
              <NavLink
                key={link.to}
                component={RouterNavLink}
                to={link.to}
                end={link.end}
                label={link.label}
              />
            ))}
            <Text size="xs" tt="uppercase" c="dimmed" fw={600} px="sm" mt="md">
              Exemplos (template)
            </Text>
            <NavLink
              component={RouterNavLink}
              to="/healthcheck"
              label="Healthcheck"
            />
          </Stack>
        </ScrollArea>

        <Box
          p="sm"
          style={{ borderTop: '1px solid var(--mantine-color-default-border)' }}
        >
          <Group gap="sm" wrap="nowrap">
            <Avatar size={32} radius="xl" color="teal">
              GM
            </Avatar>
            <Stack gap={0} style={{ minWidth: 0 }}>
              <Text size="sm" fw={500} truncate>
                Gabriel M.
              </Text>
              <Text size="xs" c="dimmed" truncate>
                gabriel@vitrinelabs.com
              </Text>
            </Stack>
          </Group>
        </Box>
      </AppShell.Navbar>

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
