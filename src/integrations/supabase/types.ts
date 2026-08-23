export type AppRole =
  | "super_admin"
  | "drum_major"
  | "drum_lead"
  | "drummer"
  | "client";

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserRole {
  id: string;
  user_id: string;
  role: AppRole;
  created_at: string;
}

export interface Client {
  id: string;
  name: string;
  slug: string | null;
  status: string | null;
  created_at: string;
  updated_at: string;
}

export interface SiteReport {
  id: string;
  client_id: string | null;
  website_id: string | null;
  title: string | null;
  status: string | null;
  created_at: string;
  updated_at: string;
}

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Partial<Profile> & { id: string };
        Update: Partial<Profile>;
      };
      user_roles: {
        Row: UserRole;
        Insert: Partial<UserRole> & { user_id: string; role: AppRole };
        Update: Partial<UserRole>;
      };
      clients: {
        Row: Client;
        Insert: Partial<Client> & { name: string };
        Update: Partial<Client>;
      };
      site_reports: {
        Row: SiteReport;
        Insert: Partial<SiteReport>;
        Update: Partial<SiteReport>;
      };
    };
    Enums: {
      app_role: AppRole;
    };
  };
};
