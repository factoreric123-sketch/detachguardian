import * as React from 'npm:react@18.3.1'
import {
  Body, Container, Head, Heading, Html, Preview, Text, Hr, Link, Img,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  customerName?: string
  qrCode?: string
  qrImageUrl?: string
}

const APP_URL = 'https://apps.apple.com/us/app/detach-guardian-app-blocker/id6825975922'

const StartUsingGuardianEmail = ({ customerName, qrCode, qrImageUrl }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Set up Detach Guardian today, before your card arrives</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Start Using Detach Guardian Before Your Card Arrives</Heading>

        <Text style={text}>{customerName ? `Hi ${customerName},` : 'Hi,'}</Text>

        <Text style={text}>
          You don't have to wait for your card. Detach Guardian can start protecting your child's iPhone or iPad today.
        </Text>

        <Text style={text}><strong>1. Download the app</strong><br />
          Install Detach Guardian on your child's iPhone or iPad from the{' '}
          <Link href={APP_URL} style={link}><strong>App Store</strong></Link>.
        </Text>

        <Text style={text}><strong>2. Create your 6-digit admin code</strong><br />
          Only adults should know this code. It always works as a backup to end a block.
        </Text>

        <Text style={text}><strong>3. Choose what to block</strong><br />
          Pick apps and websites, or use the preselected social, YouTube and game sites. Adult-content filtering is on by default.
        </Text>

        <Text style={text}><strong>4. Set a schedule</strong><br />
          Add times like homework or bedtime so blocks start on their own.
        </Text>

        {qrCode && qrImageUrl ? (<>
        <Text style={text}><strong>5. Your Detach Guardian QR code</strong><br />
          This is the Detach Guardian QR code. An adult scans it in the Detach Guardian app to end a block, the same way a tap of the card does. In Detach Guardian, go to Settings and turn on Use a QR Code, then enter this code: <strong>{qrCode}</strong>.
        </Text>

        <Link href={qrImageUrl}><Img src={qrImageUrl} width="220" height="220" alt="Detach Guardian QR code" style={qrImage} /></Link>
        <Text style={text}><Link href={qrImageUrl} style={link}>Open the Detach Guardian QR code to print it</Link></Text>

        <Text style={text}>
          <strong>Setting up an iPad?</strong> Use this QR code. An iPad can't read the card, so scanning the Detach Guardian QR code is how an adult ends a block on an iPad. On an iPhone, you can use the QR code until your card arrives.
        </Text>

        <Text style={text}>
          Keep the printed QR code somewhere your child can't get to it, like your wallet or a locked drawer.
        </Text>

        </>) : null}

        <Text style={text}>
          When your card arrives, use Card Lock in Detach Guardian on your child's iPhone to pair it so only that card can end a block.
        </Text>

        <Text style={text}>
          <strong>Best Practice</strong>: Phones off at bedtime
        </Text>

        <Text style={text}>
          Schedule a block that starts an hour before bedtime and ends after breakfast. Kids sleep better, and mornings start without scrolling.
        </Text>

        <Text style={text}>
          Best,
          <br />
          Detach Guardian
        </Text>

        <Hr style={hr} />

        <Text style={footer}>
          Questions? Contact us at getdetach@gmail.com
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: StartUsingGuardianEmail,
  subject: 'Start Using Detach Guardian Before Your Card Arrives',
  displayName: 'Start using Detach Guardian',
  previewData: { customerName: 'Jane', qrCode: '123456', qrImageUrl: 'https://vbmlmcdjaiarpegvgcvc.supabase.co/storage/v1/object/public/email-assets/guardian-unlock-qr.png' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { padding: '40px 24px', maxWidth: '580px', margin: '0 auto' }
const h1 = { fontSize: '20px', color: '#111', margin: '0 0 24px', lineHeight: '1.4' }
const text = { fontSize: '15px', color: '#222', margin: '0 0 20px', lineHeight: '1.6' }
const link = { color: '#222', textDecoration: 'none' }
const qrImage = { display: 'block', margin: '0 0 12px' }
const hr = { borderColor: '#eee', margin: '24px 0' }
const footer = { fontSize: '13px', color: '#999', margin: '0' }
