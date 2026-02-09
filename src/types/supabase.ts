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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      contestation_resolutions: {
        Row: {
          action: string
          admin_notes: string | null
          contestation_id: string
          created_at: string | null
          id: string
          resolved_at: string | null
          resolved_by_admin_id: string
        }
        Insert: {
          action: string
          admin_notes?: string | null
          contestation_id: string
          created_at?: string | null
          id?: string
          resolved_at?: string | null
          resolved_by_admin_id: string
        }
        Update: {
          action?: string
          admin_notes?: string | null
          contestation_id?: string
          created_at?: string | null
          id?: string
          resolved_at?: string | null
          resolved_by_admin_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contestation_resolutions_contestation_id_fkey"
            columns: ["contestation_id"]
            isOneToOne: true
            referencedRelation: "stat_contestations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contestation_resolutions_resolved_by_admin_id_fkey"
            columns: ["resolved_by_admin_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      goal_details: {
        Row: {
          created_at: string | null
          description: string | null
          foot_used: string | null
          goal_number: number
          id: string
          match_id: string
          match_stat_id: string
          player_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          foot_used?: string | null
          goal_number: number
          id?: string
          match_id: string
          match_stat_id: string
          player_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          foot_used?: string | null
          goal_number?: number
          id?: string
          match_id?: string
          match_stat_id?: string
          player_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "goal_details_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goal_details_match_stat_id_fkey"
            columns: ["match_stat_id"]
            isOneToOne: false
            referencedRelation: "match_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goal_details_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      match_attendance: {
        Row: {
          attended: boolean
          created_at: string | null
          id: string
          match_id: string
          player_id: string
          team: 'home' | 'away' | null
          updated_at: string | null
        }
        Insert: {
          attended?: boolean
          created_at?: string | null
          id?: string
          match_id: string
          player_id: string
          team?: 'home' | 'away' | null
          updated_at?: string | null
        }
        Update: {
          attended?: boolean
          created_at?: string | null
          id?: string
          match_id?: string
          player_id?: string
          team?: 'home' | 'away' | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "match_attendance_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_attendance_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      match_stat_approvals: {
        Row: {
          admin_id: string
          approved_at: string | null
          created_at: string | null
          id: string
          match_id: string
          retracted_at: string | null
        }
        Insert: {
          admin_id: string
          approved_at?: string | null
          created_at?: string | null
          id?: string
          match_id: string
          retracted_at?: string | null
        }
        Update: {
          admin_id?: string
          approved_at?: string | null
          created_at?: string | null
          id?: string
          match_id?: string
          retracted_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "match_stat_approvals_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_stat_approvals_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
        ]
      }
      match_stats: {
        Row: {
          assists: number | null
          created_at: string | null
          goals: number | null
          id: string
          match_id: string
          player_id: string
          positions: string[] | null
          recorded_by_admin_id: string
          updated_at: string | null
        }
        Insert: {
          assists?: number | null
          created_at?: string | null
          goals?: number | null
          id?: string
          match_id: string
          player_id: string
          positions?: string[] | null
          recorded_by_admin_id: string
          updated_at?: string | null
        }
        Update: {
          assists?: number | null
          created_at?: string | null
          goals?: number | null
          id?: string
          match_id?: string
          player_id?: string
          positions?: string[] | null
          recorded_by_admin_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "match_stats_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_stats_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_stats_recorded_by_admin_id_fkey"
            columns: ["recorded_by_admin_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      matches: {
        Row: {
          away_score: number | null
          created_at: string | null
          deleted_at: string | null
          format: string
          home_score: number | null
          id: string
          intensity_level: number | null
          match_date: string
          match_time: string
          opposition_level: number | null
          recorded_by_admin_id: string
          season_id: string
          shareable_link: string | null
          updated_at: string | null
          venue_id: string
        }
        Insert: {
          away_score?: number | null
          created_at?: string | null
          deleted_at?: string | null
          format: string
          home_score?: number | null
          id?: string
          intensity_level?: number | null
          match_date: string
          match_time: string
          opposition_level?: number | null
          recorded_by_admin_id: string
          season_id: string
          shareable_link?: string | null
          updated_at?: string | null
          venue_id: string
        }
        Update: {
          away_score?: number | null
          created_at?: string | null
          deleted_at?: string | null
          format?: string
          home_score?: number | null
          id?: string
          intensity_level?: number | null
          match_date?: string
          match_time?: string
          opposition_level?: number | null
          recorded_by_admin_id?: string
          season_id?: string
          shareable_link?: string | null
          updated_at?: string | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "matches_recorded_by_admin_id_fkey"
            columns: ["recorded_by_admin_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matches_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string | null
          id: string
          is_read: boolean | null
          match_id: string | null
          message: string
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          match_id?: string | null
          message: string
          read_at?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          match_id?: string | null
          message?: string
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      player_ratings: {
        Row: {
          created_at: string | null
          dribbling: number
          id: string
          impact: number
          match_id: string
          overall: number
          passing: number
          ratee_id: string
          rater_id: string
          shooting: number
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          dribbling: number
          id?: string
          impact: number
          match_id: string
          overall: number
          passing: number
          ratee_id: string
          rater_id: string
          shooting: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          dribbling?: number
          id?: string
          impact?: number
          match_id?: string
          overall?: number
          passing?: number
          ratee_id?: string
          rater_id?: string
          shooting?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_ratings_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_ratings_ratee_id_fkey"
            columns: ["ratee_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_ratings_rater_id_fkey"
            columns: ["rater_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      players: {
        Row: {
          archived_at: string | null
          created_at: string | null
          id: string
          is_archived: boolean | null
          jersey_number: number | null
          name: string
          nickname: string | null
          preferred_footing: string | null
          profile_picture: string | null
          updated_at: string | null
        }
        Insert: {
          archived_at?: string | null
          created_at?: string | null
          id?: string
          is_archived?: boolean | null
          jersey_number?: number | null
          name: string
          nickname?: string | null
          preferred_footing?: string | null
          profile_picture?: string | null
          updated_at?: string | null
        }
        Update: {
          archived_at?: string | null
          created_at?: string | null
          id?: string
          is_archived?: boolean | null
          jersey_number?: number | null
          name?: string
          nickname?: string | null
          preferred_footing?: string | null
          profile_picture?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      season_summaries: {
        Row: {
          created_at: string | null
          id: string
          player_of_season_id: string | null
          player_of_season_score: number | null
          season_id: string
          top_playmaker_assists: number | null
          top_playmaker_id: string | null
          top_scorer_goals: number | null
          top_scorer_id: string | null
          total_goals: number | null
          total_matches: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          player_of_season_id?: string | null
          player_of_season_score?: number | null
          season_id: string
          top_playmaker_assists?: number | null
          top_playmaker_id?: string | null
          top_scorer_goals?: number | null
          top_scorer_id?: string | null
          total_goals?: number | null
          total_matches?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          player_of_season_id?: string | null
          player_of_season_score?: number | null
          season_id?: string
          top_playmaker_assists?: number | null
          top_playmaker_id?: string | null
          top_scorer_goals?: number | null
          top_scorer_id?: string | null
          total_goals?: number | null
          total_matches?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "season_summaries_player_of_season_id_fkey"
            columns: ["player_of_season_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "season_summaries_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: true
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "season_summaries_top_playmaker_id_fkey"
            columns: ["top_playmaker_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "season_summaries_top_scorer_id_fkey"
            columns: ["top_scorer_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      seasons: {
        Row: {
          confirmed_by_admin_id: string | null
          created_at: string | null
          end_date: string | null
          ended_at: string | null
          ended_by_admin_id: string | null
          id: string
          is_active: boolean | null
          name: string
          start_date: string
          updated_at: string | null
        }
        Insert: {
          confirmed_by_admin_id?: string | null
          created_at?: string | null
          end_date?: string | null
          ended_at?: string | null
          ended_by_admin_id?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          start_date: string
          updated_at?: string | null
        }
        Update: {
          confirmed_by_admin_id?: string | null
          created_at?: string | null
          end_date?: string | null
          ended_at?: string | null
          ended_by_admin_id?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          start_date?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "seasons_confirmed_by_admin_id_fkey"
            columns: ["confirmed_by_admin_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seasons_ended_by_admin_id_fkey"
            columns: ["ended_by_admin_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      stat_contestations: {
        Row: {
          contested_field: string
          created_at: string | null
          current_value: string
          id: string
          match_id: string
          match_stat_id: string
          player_id: string
          proposed_value: string
          reason: string | null
          status: string
          updated_at: string | null
        }
        Insert: {
          contested_field: string
          created_at?: string | null
          current_value: string
          id?: string
          match_id: string
          match_stat_id: string
          player_id: string
          proposed_value: string
          reason?: string | null
          status?: string
          updated_at?: string | null
        }
        Update: {
          contested_field?: string
          created_at?: string | null
          current_value?: string
          id?: string
          match_id?: string
          match_stat_id?: string
          player_id?: string
          proposed_value?: string
          reason?: string | null
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stat_contestations_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stat_contestations_match_stat_id_fkey"
            columns: ["match_stat_id"]
            isOneToOne: false
            referencedRelation: "match_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stat_contestations_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          created_at: string | null
          id: string
          last_login_at: string | null
          onboarding_completed: boolean | null
          phone_number: string | null
          phone_verified: boolean | null
          player_id: string | null
          role: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          last_login_at?: string | null
          onboarding_completed?: boolean | null
          phone_number?: string | null
          phone_verified?: boolean | null
          player_id?: string | null
          role?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          last_login_at?: string | null
          onboarding_completed?: boolean | null
          phone_number?: string | null
          phone_verified?: boolean | null
          player_id?: string | null
          role?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "users_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: true
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      venues: {
        Row: {
          created_at: string | null
          deactivated_at: string | null
          id: string
          is_active: boolean | null
          location: string | null
          name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          deactivated_at?: string | null
          id?: string
          is_active?: boolean | null
          location?: string | null
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          deactivated_at?: string | null
          id?: string
          is_active?: boolean | null
          location?: string | null
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      votes: {
        Row: {
          created_at: string | null
          id: string
          match_id: string
          updated_at: string | null
          vote_type: string
          votee_id: string
          voter_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          match_id: string
          updated_at?: string | null
          vote_type: string
          votee_id: string
          voter_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          match_id?: string
          updated_at?: string | null
          vote_type?: string
          votee_id?: string
          voter_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "votes_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "votes_votee_id_fkey"
            columns: ["votee_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "votes_voter_id_fkey"
            columns: ["voter_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      current_player_id: { Args: never; Returns: string }
      is_admin: { Args: never; Returns: boolean }
      is_super_admin: { Args: never; Returns: boolean }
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
    Enums: {},
  },
} as const
