
import { createClient } from
  'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL =
  'https://cddybgyuxvemnhivlamo.supabase.co';

const SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable__5scfh8Lt6B_qX3Fs-I_6Q_ycEJv7ZN';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
