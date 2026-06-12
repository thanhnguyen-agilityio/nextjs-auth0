import { redirect } from 'next/navigation';
import { Box, Button, Card, Callout, Heading, Text } from '@radix-ui/themes';
import { ExclamationTriangleIcon } from '@radix-ui/react-icons';

import { auth0 } from '@/lib/auth0';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await auth0.getSession();

  if (session) {
    redirect('/');
  }

  const { error } = await searchParams;

  return (
    <Box
      style={{ minHeight: '100vh' }}
      className="flex items-center justify-center"
    >
      <Card size="4" style={{ width: 400 }}>
        <Heading size="6" mb="2">
          Admin Login
        </Heading>
        <Text as="p" color="gray" size="2" mb="5">
          Sign in to your admin account
        </Text>

        {error && (
          <Callout.Root color="red" mb="4">
            <Callout.Icon>
              <ExclamationTriangleIcon />
            </Callout.Icon>
            <Callout.Text>{error}</Callout.Text>
          </Callout.Root>
        )}

        <a href="/auth/login">
          <Button size="3" style={{ width: '100%' }}>
            Sign in
          </Button>
        </a>
      </Card>
    </Box>
  );
}
