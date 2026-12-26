import { Body, Button, Container, Head, Html, Img, Text } from 'react-email';

type Props = { firstName?: string; startsAt: string; professional?: string; reason: string };

export default function Reminder({ firstName, startsAt, professional, reason }: Props) {
  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: '#f4f4f4', fontFamily: 'Inter, sans-serif' }}>
        <Container style={{ backgroundColor: '#fff', borderLeft: '4px solid #2aa198', padding: '1.5rem' }}>
          <Img src="https://clinicaarce.example/logo.svg" width="160" />
          <Text>Hola {firstName},</Text>
          <Text>Tienes una cita el {startsAt} con {professional} por: {reason}</Text>
          <Button href={`https://clinicaarce.example/citas/cancelar?ok=1&motivo=${reason}`}>Click aquí</Button>
        </Container>
      </Body>
    </Html>
  );
}
