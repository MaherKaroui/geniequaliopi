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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action: string
          city: string | null
          country: string | null
          created_at: string
          description: string | null
          form_data: Json | null
          id: string
          ip_address: string | null
          page: string | null
          region: string | null
          user_agent: string | null
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          city?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          form_data?: Json | null
          id?: string
          ip_address?: string | null
          page?: string | null
          region?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          city?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          form_data?: Json | null
          id?: string
          ip_address?: string | null
          page?: string | null
          region?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      baremes_apprentissage: {
        Row: {
          annee_contrat: number
          created_at: string
          id: string
          pourcentage: number
          tranche_age: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          annee_contrat: number
          created_at?: string
          id?: string
          pourcentage: number
          tranche_age: string
          updated_at?: string
        }
        Update: {
          annee_contrat?: number
          created_at?: string
          id?: string
          pourcentage?: number
          tranche_age?: string
          updated_at?: string
        }
        Relationships: []
      }
      bpf_analyses: {
        Row: {
          created_at: string
          donnees: NonNullable<Json>
          exercice: string
          id: string
          organisme: string
          resultats: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          donnees?: NonNullable<Json>
          exercice?: string
          id?: string
          organisme?: string
          resultats?: NonNullable<Json>
          user_id: string
        }
        Update: {
          created_at?: string
          donnees?: NonNullable<Json>
          exercice?: string
          id?: string
          organisme?: string
          resultats?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      edof_centre_profils: {
        Row: {
          centre: NonNullable<Json>
          cle: string
          formateur: string
          id: string
          jury: NonNullable<Json>
          signatures: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          centre?: NonNullable<Json>
          cle: string
          formateur?: string
          id?: string
          jury?: NonNullable<Json>
          signatures?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Update: {
          centre?: NonNullable<Json>
          cle?: string
          formateur?: string
          id?: string
          jury?: NonNullable<Json>
          signatures?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      formation_presets: {
        Row: {
          code_rncp: string | null
          created_at: string
          created_by: string
          data: NonNullable<Json>
          duree_heures: number
          id: string
          intitule: string
          intitule_normalise: string
          progression: NonNullable<Json>
          statut: string
          type_action: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code_rncp?: string | null
          created_at?: string
          created_by: string
          data?: NonNullable<Json>
          duree_heures?: number
          id?: string
          intitule: string
          intitule_normalise: string
          progression?: NonNullable<Json>
          statut?: string
          type_action?: string
          updated_at?: string
        }
        Update: {
          code_rncp?: string | null
          created_at?: string
          created_by?: string
          data?: NonNullable<Json>
          duree_heures?: number
          id?: string
          intitule?: string
          intitule_normalise?: string
          progression?: NonNullable<Json>
          statut?: string
          type_action?: string
          updated_at?: string
        }
        Relationships: []
      }
      modeles_formation: {
        Row: {
          created_at: string
          donnees: NonNullable<Json>
          id: string
          nom: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          donnees?: NonNullable<Json>
          id?: string
          nom?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          donnees?: NonNullable<Json>
          id?: string
          nom?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          disabled: boolean
          display_name: string | null
          email: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          disabled?: boolean
          display_name?: string | null
          email?: string | null
          id: string
        }
        Update: {
          created_at?: string
          disabled?: boolean
          display_name?: string | null
          email?: string | null
          id?: string
        }
        Relationships: []
      }
      profils_employeurs: {
        Row: {
          created_at: string
          donnees: NonNullable<Json>
          id: string
          nom: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          donnees?: NonNullable<Json>
          id?: string
          nom?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          donnees?: NonNullable<Json>
          id?: string
          nom?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      rapide_generations: {
        Row: {
          created_at: string
          formation: Json | null
          id: string
          name: string
          nb_documents: number | null
          organisme: Json | null
          stagiaires: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          formation?: Json | null
          id?: string
          name: string
          nb_documents?: number | null
          organisme?: Json | null
          stagiaires?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          formation?: Json | null
          id?: string
          name?: string
          nb_documents?: number | null
          organisme?: Json | null
          stagiaires?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      saved_dossiers: {
        Row: {
          archived: boolean
          created_at: string
          formation: NonNullable<Json>
          id: string
          name: string
          organisme: NonNullable<Json>
          stagiaires: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          created_at?: string
          formation: NonNullable<Json>
          id?: string
          name?: string
          organisme: NonNullable<Json>
          stagiaires?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          archived?: boolean
          created_at?: string
          formation?: NonNullable<Json>
          id?: string
          name?: string
          organisme?: NonNullable<Json>
          stagiaires?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      saved_edof_automatisations: {
        Row: {
          centre: NonNullable<Json>
          created_at: string
          envois: NonNullable<Json>
          export_name: string
          fichiers: NonNullable<Json>
          id: string
          jurys: NonNullable<Json>
          name: string
          resume: NonNullable<Json>
          siret: string
          updated_at: string
          user_id: string
          zip_path: string | null
        }
        ComputedFields: never
        Insert: {
          centre?: NonNullable<Json>
          created_at?: string
          envois?: NonNullable<Json>
          export_name?: string
          fichiers?: NonNullable<Json>
          id?: string
          jurys?: NonNullable<Json>
          name: string
          resume?: NonNullable<Json>
          siret?: string
          updated_at?: string
          user_id?: string
          zip_path?: string | null
        }
        Update: {
          centre?: NonNullable<Json>
          created_at?: string
          envois?: NonNullable<Json>
          export_name?: string
          fichiers?: NonNullable<Json>
          id?: string
          jurys?: NonNullable<Json>
          name?: string
          resume?: NonNullable<Json>
          siret?: string
          updated_at?: string
          user_id?: string
          zip_path?: string | null
        }
        Relationships: []
      }
      saved_ey_controls: {
        Row: {
          archived: boolean
          created_at: string
          doc_states: NonNullable<Json>
          doc_style: Json | null
          formation: NonNullable<Json>
          id: string
          name: string
          organisme: NonNullable<Json>
          stagiaires: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          created_at?: string
          doc_states?: NonNullable<Json>
          doc_style?: Json | null
          formation: NonNullable<Json>
          id?: string
          name?: string
          organisme: NonNullable<Json>
          stagiaires?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          archived?: boolean
          created_at?: string
          doc_states?: NonNullable<Json>
          doc_style?: Json | null
          formation?: NonNullable<Json>
          id?: string
          name?: string
          organisme?: NonNullable<Json>
          stagiaires?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      saved_nda_dossiers: {
        Row: {
          created_at: string
          cv_formateur: string
          formation: NonNullable<Json>
          id: string
          name: string
          organisme: NonNullable<Json>
          stagiaires: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cv_formateur?: string
          formation: NonNullable<Json>
          id?: string
          name?: string
          organisme: NonNullable<Json>
          stagiaires?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          cv_formateur?: string
          formation?: NonNullable<Json>
          id?: string
          name?: string
          organisme?: NonNullable<Json>
          stagiaires?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      saved_opco_dossiers: {
        Row: {
          annee_controle: string
          created_at: string
          doc_states: NonNullable<Json>
          formation: NonNullable<Json>
          id: string
          name: string
          organisme: NonNullable<Json>
          ref_dossier: string
          stagiaires: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          annee_controle?: string
          created_at?: string
          doc_states?: NonNullable<Json>
          formation: NonNullable<Json>
          id?: string
          name?: string
          organisme: NonNullable<Json>
          ref_dossier?: string
          stagiaires?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          annee_controle?: string
          created_at?: string
          doc_states?: NonNullable<Json>
          formation?: NonNullable<Json>
          id?: string
          name?: string
          organisme?: NonNullable<Json>
          ref_dossier?: string
          stagiaires?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      saved_themes: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          config: NonNullable<Json>
          created_at?: string
          id?: string
          name: string
          user_id: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      saved_vae_dossiers: {
        Row: {
          candidat: NonNullable<Json>
          certification: NonNullable<Json>
          contents: NonNullable<Json>
          created_at: string
          id: string
          name: string
          organisme: NonNullable<Json>
          session: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          candidat?: NonNullable<Json>
          certification?: NonNullable<Json>
          contents?: NonNullable<Json>
          created_at?: string
          id?: string
          name: string
          organisme?: NonNullable<Json>
          session?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          candidat?: NonNullable<Json>
          certification?: NonNullable<Json>
          contents?: NonNullable<Json>
          created_at?: string
          id?: string
          name?: string
          organisme?: NonNullable<Json>
          session?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      smic_references: {
        Row: {
          created_at: string
          date_effet: string
          id: string
          montant_mensuel_35h: number
          source: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_effet: string
          id?: string
          montant_mensuel_35h: number
          source?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date_effet?: string
          id?: string
          montant_mensuel_35h?: number
          source?: string
          updated_at?: string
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
        ComputedFields: never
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
      claim_formation_preset_step: {
        Args: { p_id: string; p_lease: string; p_step: string; p_user: string }
        Returns: Json
      }
      finish_formation_preset_step: {
        Args: {
          p_error?: Json
          p_id: string
          p_lease: string
          p_result: Json
          p_step: string
          p_user: string
        }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      saved_dossiers_liste: {
        Args: { p_user: string }
        Returns: {
          archived: boolean
          created_at: string
          id: string
          intitule: string
          name: string
          nb_stagiaires: number
          noms_stagiaires: string
          org_nom: string
          type_action: string
          updated_at: string
        }[]
      }
      transition_formation_preset: {
        Args: {
          p_action: string
          p_id: string
          p_index?: number
          p_user: string
        }
        Returns: {
          code_rncp: string | null
          created_at: string
          created_by: string
          data: NonNullable<Json>
          duree_heures: number
          id: string
          intitule: string
          intitule_normalise: string
          progression: NonNullable<Json>
          statut: string
          type_action: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "formation_presets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      app_role: "super_admin" | "admin" | "user"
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
    Enums: {
      app_role: ["super_admin", "admin", "user"],
    },
  },
} as const
