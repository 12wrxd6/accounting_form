// Supabase connection
// Publishable key lang ang ilagay dito. Huwag ang secret o service_role key.
const SUPABASE_URL = 'https://pjndpaqcbclekyomswvz.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Lb8j_WIEvVPe525zvmlunA_tvukgpZx';

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);