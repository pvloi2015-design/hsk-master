
import { supabase } from './supabase.js';

// Kiểm tra kết nối Supabase
async function checkSupabase() {
  try {
    const { error } = await supabase.auth.getSession();

    if (error) {
      console.error('Lỗi Supabase:', error.message);
      return;
    }

    console.log('HSK MASTER: Kết nối Supabase thành công!');
  } catch (error) {
    console.error('Không thể kết nối:', error);
  }
}

checkSupabase();
