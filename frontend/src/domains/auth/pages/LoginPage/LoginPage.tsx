import {
  Alert,
  Anchor,
  Box,
  Button,
  Center,
  Group,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useLogin } from '../../hooks/useLogin';
import { Logo } from '@/components/atoms/Logo';
import { ColorSchemeToggle } from '@/components/atoms/ColorSchemeToggle';

interface LoginFormValues {
  username: string;
  password: string;
}

export function LoginPage() {
  const loginMutation = useLogin();
  const form = useForm<LoginFormValues>({
    initialValues: { username: '', password: '' },
    validate: {
      username: (v) => (v.trim().length === 0 ? 'Informe o usuário' : null),
      password: (v) => (v.length === 0 ? 'Informe a senha' : null),
    },
  });

  const handleSubmit = form.onSubmit((values) => {
    loginMutation.mutate(values);
  });

  return (
    <Box
      mih="100vh"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at top left, rgba(20, 184, 166, 0.10), transparent 50%), radial-gradient(ellipse at bottom right, rgba(94, 201, 184, 0.08), transparent 50%)',
      }}
    >
      <Group justify="flex-end" p="md">
        <ColorSchemeToggle />
      </Group>

      <Center mih="calc(100vh - 64px)" px="md">
        <Stack align="center" gap="xl" w="100%" maw={420}>
          <Logo size={56} />

          <Paper withBorder shadow="xl" p="xl" radius="lg" w="100%">
            <Stack gap="lg">
              <Stack gap={4} align="center">
                <Title order={3}>Bem-vindo de volta</Title>
                <Text c="dimmed" size="sm" ta="center">
                  Entre na sua conta para criar criativos
                </Text>
              </Stack>

              <form onSubmit={handleSubmit}>
                <Stack>
                  <TextInput
                    label="Usuário"
                    placeholder="seu.usuario"
                    required
                    size="md"
                    autoComplete="username"
                    {...form.getInputProps('username')}
                  />
                  <PasswordInput
                    label="Senha"
                    placeholder="••••••••"
                    required
                    size="md"
                    autoComplete="current-password"
                    {...form.getInputProps('password')}
                  />
                  {loginMutation.isError && (
                    <Alert color="red" title="Falha no login" radius="md">
                      Verifique usuário e senha.
                    </Alert>
                  )}
                  <Button
                    type="submit"
                    loading={loginMutation.isPending}
                    fullWidth
                    size="md"
                    mt="sm"
                  >
                    Entrar
                  </Button>
                </Stack>
              </form>
            </Stack>
          </Paper>

          <Text size="xs" c="dimmed" ta="center">
            Precisa de ajuda? <Anchor size="xs">Fale com o suporte</Anchor>
          </Text>
        </Stack>
      </Center>
    </Box>
  );
}
