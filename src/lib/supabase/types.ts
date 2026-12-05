// Types for the tables in supabase/migrations, in the shape `supabase gen types typescript` produces.
// Regenerate with: supabase gen types typescript --linked > src/lib/supabase/types.ts

export type LeadStatus = "new" | "contacted" | "offer_sent" | "closed";

export type Database = {
  public: {
    Tables: {
      leads: {
        Row: {
          id: string;
          created_at: string;
          locale: string;
          type: string;
          units: number | null;
          location: string;
          occupancy: string;
          timeline: string;
          rent: number | null;
          message: string | null;
          name: string;
          email: string;
          phone: string;
          consent_at: string;
          status: LeadStatus;
        };
        Insert: {
          id?: string;
          created_at?: string;
          locale: string;
          type: string;
          units?: number | null;
          location: string;
          occupancy: string;
          timeline: string;
          rent?: number | null;
          message?: string | null;
          name: string;
          email: string;
          phone: string;
          consent_at?: string;
          status?: LeadStatus;
        };
        Update: {
          status?: LeadStatus;
        };
        Relationships: [];
      };
      admins: {
        Row: { user_id: string; created_at: string };
        Insert: { user_id: string; created_at?: string };
        Update: { user_id?: string; created_at?: string };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};

export type LeadRow = Database["public"]["Tables"]["leads"]["Row"];
