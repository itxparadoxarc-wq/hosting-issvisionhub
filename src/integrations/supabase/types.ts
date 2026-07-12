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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      access_codes: {
        Row: {
          billing_start_date: string | null
          client_domain: string | null
          code: string
          company: string | null
          created_at: string
          created_by: string | null
          currency: string | null
          email: string | null
          expires_at: string | null
          full_name: string | null
          id: string
          monthly_amount_cents: number | null
          notes: string | null
          phone: string | null
          plan_label: string | null
          role: Database["public"]["Enums"]["app_role"]
          used_at: string | null
          used_by: string | null
          vercel_project_name: string | null
          whatsapp: string | null
        }
        Insert: {
          billing_start_date?: string | null
          client_domain?: string | null
          code: string
          company?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string | null
          email?: string | null
          expires_at?: string | null
          full_name?: string | null
          id?: string
          monthly_amount_cents?: number | null
          notes?: string | null
          phone?: string | null
          plan_label?: string | null
          role: Database["public"]["Enums"]["app_role"]
          used_at?: string | null
          used_by?: string | null
          vercel_project_name?: string | null
          whatsapp?: string | null
        }
        Update: {
          billing_start_date?: string | null
          client_domain?: string | null
          code?: string
          company?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string | null
          email?: string | null
          expires_at?: string | null
          full_name?: string | null
          id?: string
          monthly_amount_cents?: number | null
          notes?: string | null
          phone?: string | null
          plan_label?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          used_at?: string | null
          used_by?: string | null
          vercel_project_name?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      activity_logs: {
        Row: {
          action: string
          created_at: string
          entity: string | null
          entity_id: string | null
          id: string
          metadata: Json | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          entity?: string | null
          entity_id?: string | null
          id?: string
          metadata?: Json | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          entity?: string | null
          entity_id?: string | null
          id?: string
          metadata?: Json | null
          user_id?: string | null
        }
        Relationships: []
      }
      broadcasts: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          title: string
        }
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          id?: string
          title: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          title?: string
        }
        Relationships: []
      }
      deployments: {
        Row: {
          author: string | null
          branch: string | null
          build_logs: string | null
          commit_message: string | null
          commit_sha: string | null
          created_at: string
          duration_seconds: number | null
          environment: string
          id: string
          project_id: string
          status: string
          user_id: string
        }
        Insert: {
          author?: string | null
          branch?: string | null
          build_logs?: string | null
          commit_message?: string | null
          commit_sha?: string | null
          created_at?: string
          duration_seconds?: number | null
          environment?: string
          id?: string
          project_id: string
          status?: string
          user_id: string
        }
        Update: {
          author?: string | null
          branch?: string | null
          build_logs?: string | null
          commit_message?: string | null
          commit_sha?: string | null
          created_at?: string
          duration_seconds?: number | null
          environment?: string
          id?: string
          project_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deployments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      domains: {
        Row: {
          created_at: string
          dns_status: string
          domain: string
          id: string
          is_primary: boolean
          project_id: string
          ssl_expires_at: string | null
          ssl_issuer: string | null
          ssl_status: string
          user_id: string
          verified: boolean
        }
        Insert: {
          created_at?: string
          dns_status?: string
          domain: string
          id?: string
          is_primary?: boolean
          project_id: string
          ssl_expires_at?: string | null
          ssl_issuer?: string | null
          ssl_status?: string
          user_id: string
          verified?: boolean
        }
        Update: {
          created_at?: string
          dns_status?: string
          domain?: string
          id?: string
          is_primary?: boolean
          project_id?: string
          ssl_expires_at?: string | null
          ssl_issuer?: string | null
          ssl_status?: string
          user_id?: string
          verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "domains_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      hosting_plans: {
        Row: {
          bandwidth_gb: number
          cadence: string
          cpu_cores: number
          created_at: string
          currency: string
          description: string | null
          features: Json
          highlight: boolean
          id: string
          is_active: boolean
          name: string
          price_label: string | null
          price_monthly: number
          ram_mb: number
          slug: string
          sort_order: number
          storage_gb: number
          tagline: string | null
        }
        Insert: {
          bandwidth_gb?: number
          cadence?: string
          cpu_cores?: number
          created_at?: string
          currency?: string
          description?: string | null
          features?: Json
          highlight?: boolean
          id?: string
          is_active?: boolean
          name: string
          price_label?: string | null
          price_monthly?: number
          ram_mb?: number
          slug: string
          sort_order?: number
          storage_gb?: number
          tagline?: string | null
        }
        Update: {
          bandwidth_gb?: number
          cadence?: string
          cpu_cores?: number
          created_at?: string
          currency?: string
          description?: string | null
          features?: Json
          highlight?: boolean
          id?: string
          is_active?: boolean
          name?: string
          price_label?: string | null
          price_monthly?: number
          ram_mb?: number
          slug?: string
          sort_order?: number
          storage_gb?: number
          tagline?: string | null
        }
        Relationships: []
      }
      invoices: {
        Row: {
          amount: number
          charge_error: string | null
          charge_reference: string | null
          created_at: string
          currency: string
          description: string | null
          due_date: string | null
          id: string
          invoice_number: string
          paid_at: string | null
          payment_method: string | null
          payment_note: string | null
          payment_reference: string | null
          period_end: string | null
          period_start: string | null
          plan_slug: string | null
          status: string
          submitted_at: string | null
          user_id: string
        }
        Insert: {
          amount: number
          charge_error?: string | null
          charge_reference?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          due_date?: string | null
          id?: string
          invoice_number: string
          paid_at?: string | null
          payment_method?: string | null
          payment_note?: string | null
          payment_reference?: string | null
          period_end?: string | null
          period_start?: string | null
          plan_slug?: string | null
          status?: string
          submitted_at?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          charge_error?: string | null
          charge_reference?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          due_date?: string | null
          id?: string
          invoice_number?: string
          paid_at?: string | null
          payment_method?: string | null
          payment_note?: string | null
          payment_reference?: string | null
          period_end?: string | null
          period_start?: string | null
          plan_slug?: string | null
          status?: string
          submitted_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          link: string | null
          read: boolean
          title: string
          type: string
          user_id: string
        }
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read?: boolean
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      password_reset_tokens: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          token_hash: string
          used_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          token_hash: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          token_hash?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      payment_methods: {
        Row: {
          created_at: string
          details: string
          id: string
          instructions: string | null
          is_active: boolean
          label: string
          method_type: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          details: string
          id?: string
          instructions?: string | null
          is_active?: boolean
          label: string
          method_type: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          details?: string
          id?: string
          instructions?: string | null
          is_active?: boolean
          label?: string
          method_type?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      plan_requests: {
        Row: {
          admin_notes: string | null
          company: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          message: string | null
          plan: string
          status: string
          updated_at: string
          website: string | null
        }
        Insert: {
          admin_notes?: string | null
          company?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          message?: string | null
          plan: string
          status?: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          admin_notes?: string | null
          company?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          message?: string | null
          plan?: string
          status?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          billing_start_date: string | null
          billing_status: string | null
          card_brand: string | null
          card_last4: string | null
          client_domain: string | null
          company: string | null
          created_at: string
          currency: string | null
          email: string | null
          full_name: string | null
          id: string
          is_active: boolean
          monthly_amount_cents: number | null
          next_billing_date: string | null
          phone: string | null
          plan_label: string | null
          safepay_customer_id: string | null
          safepay_token_id: string | null
          timezone: string | null
          updated_at: string
          vercel_project_id: string | null
          vercel_project_name: string | null
          whatsapp: string | null
        }
        Insert: {
          avatar_url?: string | null
          billing_start_date?: string | null
          billing_status?: string | null
          card_brand?: string | null
          card_last4?: string | null
          client_domain?: string | null
          company?: string | null
          created_at?: string
          currency?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          is_active?: boolean
          monthly_amount_cents?: number | null
          next_billing_date?: string | null
          phone?: string | null
          plan_label?: string | null
          safepay_customer_id?: string | null
          safepay_token_id?: string | null
          timezone?: string | null
          updated_at?: string
          vercel_project_id?: string | null
          vercel_project_name?: string | null
          whatsapp?: string | null
        }
        Update: {
          avatar_url?: string | null
          billing_start_date?: string | null
          billing_status?: string | null
          card_brand?: string | null
          card_last4?: string | null
          client_domain?: string | null
          company?: string | null
          created_at?: string
          currency?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          is_active?: boolean
          monthly_amount_cents?: number | null
          next_billing_date?: string | null
          phone?: string | null
          plan_label?: string | null
          safepay_customer_id?: string | null
          safepay_token_id?: string | null
          timezone?: string | null
          updated_at?: string
          vercel_project_id?: string | null
          vercel_project_name?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      projects: {
        Row: {
          bandwidth_used_gb: number
          created_at: string
          environment: string
          framework: string | null
          hosting_plan_id: string | null
          id: string
          name: string
          preview_url: string | null
          production_url: string | null
          region: string | null
          status: string
          storage_used_gb: number
          updated_at: string
          user_id: string
        }
        Insert: {
          bandwidth_used_gb?: number
          created_at?: string
          environment?: string
          framework?: string | null
          hosting_plan_id?: string | null
          id?: string
          name: string
          preview_url?: string | null
          production_url?: string | null
          region?: string | null
          status?: string
          storage_used_gb?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          bandwidth_used_gb?: number
          created_at?: string
          environment?: string
          framework?: string | null
          hosting_plan_id?: string | null
          id?: string
          name?: string
          preview_url?: string | null
          production_url?: string | null
          region?: string | null
          status?: string
          storage_used_gb?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_hosting_plan_id_fkey"
            columns: ["hosting_plan_id"]
            isOneToOne: false
            referencedRelation: "hosting_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      support_messages: {
        Row: {
          author_id: string
          body: string
          created_at: string
          id: string
          ticket_id: string
        }
        Insert: {
          author_id: string
          body: string
          created_at?: string
          id?: string
          ticket_id: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          id?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          created_at: string
          id: string
          priority: string
          status: string
          subject: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          priority?: string
          status?: string
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          priority?: string
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "client"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "client"],
    },
  },
} as const
