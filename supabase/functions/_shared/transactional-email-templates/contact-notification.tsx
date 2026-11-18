import * as React from 'npm:react@18.3.1'
import { Body, Container, Head, Heading, Html, Preview, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const ContactNotification = ({ name = '', email = '', message = '' }: { name?: string; email?: string; message?: string }) => (
  <Html lang="en"><Head /><Preview>New Detach Guardian contact message</Preview>
    <Body style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }}>
      <Container style={{ padding: '40px 24px', maxWidth: '580px', color: '#222222' }}>
        <Heading>Detach Guardian contact message</Heading>
        <Text>Name: {name}</Text><Text>Email: {email}</Text>
        <Text style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{message}</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: ContactNotification,
  subject: 'New Detach Guardian contact message',
  to: 'getdetach@gmail.com',
  displayName: 'Contact message notification',
  previewData: { name: 'Jane Doe', email: 'jane@example.com', message: 'I have a question about school orders.' },
} satisfies TemplateEntry