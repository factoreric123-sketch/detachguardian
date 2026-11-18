export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      affiliate_orders: {
        Row: {
          affiliate_code: string
          amount_total_cents: number
          commission_cents: number
          country: string | null
          created_at: string
          currency: string | null
          customer_email: string | null
          id: string
          is_us: boolean
          quantity: number
          stripe_session_id: string
        }
        Insert: {
          affiliate_code: string
          amount_total_cents?: number
          commission_cents?: number
          country?: string | null
          created_at?: string
          currency?: string | null
          customer_email?: string | null
          id?: string
          is_us?: boolean
          quantity?: number
          stripe_session_id: string
        }
        Update: {
          affiliate_code?: string
          amount_total_cents?: number
          commission_cents?: number
          country?: string | null
          created_at?: string
          currency?: string | null
          customer_email?: string | null
          id?: string
          is_us?: boolean
          quantity?: number
          stripe_session_id?: string
        }
        Relationships: []
      }
      affiliates: {
        Row: {
          active: boolean
          code: string
          created_at: string
          id: string
          intl_commission_cents: number
          name: string | null
          updated_at: string
          us_commission_cents: number
        }
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          id?: string
          intl_commission_cents?: number
          name?: string | null
          updated_at?: string
          us_commission_cents?: number
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          id?: string
          intl_commission_cents?: number
          name?: string | null
          updated_at?: string
          us_commission_cents?: number
        }
        Relationships: []
      }
      blog_posts_cms: {
        Row: {
          content_html: string | null
          content_markdown: string | null
          created_at: string
          excerpt: string | null
          external_id: number
          faq_json_ld: Json | null
          hero_image_url: string | null
          id: string
          json_ld: Json | null
          keywords: string[] | null
          language_code: string | null
          meta_description: string | null
          published_at: string
          seed_keyword: string | null
          slug: string
          synced_at: string
          title: string
          updated_at: string
        }
        Insert: {
          content_html?: string | null
          content_markdown?: string | null
          created_at?: string
          excerpt?: string | null
          external_id: number
          faq_json_ld?: Json | null
          hero_image_url?: string | null
          id?: string
          json_ld?: Json | null
          keywords?: string[] | null
          language_code?: string | null
          meta_description?: string | null
          published_at?: string
          seed_keyword?: string | null
          slug: string
          synced_at?: string
          title: string
          updated_at?: string
        }
        Update: {
          content_html?: string | null
          content_markdown?: string | null
          created_at?: string
          excerpt?: string | null
          external_id?: number
          faq_json_ld?: Json | null
          hero_image_url?: string | null
          id?: string
          json_ld?: Json | null
          keywords?: string[] | null
          language_code?: string | null
          meta_description?: string | null
          published_at?: string
          seed_keyword?: string | null
          slug?: string
          synced_at?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          notification_id: string | null
          notification_status: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          notification_id?: string | null
          notification_status?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          notification_id?: string | null
          notification_status?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      failed_payment_followups: {
        Row: {
          cancelled_at: string | null
          created_at: string
          email: string
          first_failed_at: string
          id: string
          send_after: string
          sent_at: string | null
          stripe_payment_intent_id: string | null
          updated_at: string
        }
        Insert: {
          cancelled_at?: string | null
          created_at?: string
          email: string
          first_failed_at?: string
          id?: string
          send_after?: string
          sent_at?: string | null
          stripe_payment_intent_id?: string | null
          updated_at?: string
        }
        Update: {
          cancelled_at?: string | null
          created_at?: string
          email?: string
          first_failed_at?: string
          id?: string
          send_after?: string
          sent_at?: string | null
          stripe_payment_intent_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      order_confirmation_sends: {
        Row: {
          created_at: string
          id: string
          recipient_email: string
          stripe_session_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          recipient_email: string
          stripe_session_id: string
        }
        Update: {
          created_at?: string
          id?: string
          recipient_email?: string
          stripe_session_id?: string
        }
        Relationships: []
      }
      order_numbers: {
        Row: {
          confirmation_code: string | null
          created_at: string
          order_number: number
          stripe_session_id: string
        }
        Insert: {
          confirmation_code?: string | null
          created_at?: string
          order_number?: never
          stripe_session_id: string
        }
        Update: {
          confirmation_code?: string | null
          created_at?: string
          order_number?: never
          stripe_session_id?: string
        }
        Relationships: []
      }
      order_qr_codes: {
        Row: {
          code: string
          created_at: string
          id: string
          stripe_session_id: string
          updated_at: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
          stripe_session_id: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          stripe_session_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      qr_code_pool: {
        Row: {
          code: string
          created_at: string
          customer_email: string | null
          customer_name: string | null
          sent_out: boolean
          updated_at: string
        }
        Insert: {
          code: string
          created_at?: string
          customer_email?: string | null
          customer_name?: string | null
          sent_out?: boolean
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          customer_email?: string | null
          customer_name?: string | null
          sent_out?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      review_offer_followups: {
        Row: {
          created_at: string
          customer_name: string | null
          email: string
          id: string
          send_after: string
          sent_at: string | null
          stripe_session_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          customer_name?: string | null
          email: string
          id?: string
          send_after: string
          sent_at?: string | null
          stripe_session_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_name?: string | null
          email?: string
          id?: string
          send_after?: string
          sent_at?: string | null
          stripe_session_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      shipping_confirmation_sends: {
        Row: {
          created_at: string
          customer_name: string | null
          id: string
          recipient_email: string
          send_after: string
          sent_at: string | null
          stripe_session_id: string
        }
        Insert: {
          created_at?: string
          customer_name?: string | null
          id?: string
          recipient_email: string
          send_after: string
          sent_at?: string | null
          stripe_session_id: string
        }
        Update: {
          created_at?: string
          customer_name?: string | null
          id?: string
          recipient_email?: string
          send_after?: string
          sent_at?: string | null
          stripe_session_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      assign_order_qr_code: { Args: { _session_id: string }; Returns: string }
      get_or_create_order_number: {
        Args: { _session_id: string }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
