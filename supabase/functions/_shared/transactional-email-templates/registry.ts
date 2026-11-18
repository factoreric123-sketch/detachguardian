/// <reference types="npm:@types/react@18.3.1" />
import * as React from 'npm:react@18.3.1'

export interface TemplateEntry {
  component: React.ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  to?: string
  displayName?: string
  previewData?: Record<string, any>
}

import { template as orderConfirmation } from './order-confirmation.tsx'
import { template as orderNotificationInternal } from './order-notification-internal.tsx'
import { template as startUsingDetach } from './start-using-detach.tsx'
import { template as paymentFailedFollowup } from './payment-failed-followup.tsx'
import { template as reviewOffer } from './review-offer.tsx'
import { template as shippingConfirmation } from './shipping-confirmation.tsx'
import { template as contactNotification } from './contact-notification.tsx'

export const TEMPLATES: Record<string, TemplateEntry> = {
  'contact-notification': contactNotification,
  'order-confirmation': orderConfirmation,
  'order-notification-internal': orderNotificationInternal,
  'start-using-detach': startUsingDetach,
  'payment-failed-followup': paymentFailedFollowup,
  'review-offer': reviewOffer,
  'shipping-confirmation': shippingConfirmation,
}
