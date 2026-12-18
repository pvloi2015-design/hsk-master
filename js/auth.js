
import { supabase } from './supabase.js';

// 1. ĐĂNG KÝ TÀI KHOẢN
export async function registerUser(fullName, email, password) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password: password,
    options: {
      data: {
        display_name: fullName.trim()
      },
      emailRedirectTo:
        'https://pvloi2015-design.github.io/hsk-master/login.html'
    }
  });

  if (error) throw error;

  return data;
}

// 2. ĐĂNG NHẬP
export async function loginUser(email, password) {
  const { data, error } =
    await supabase.auth.signInWithPassword({
      email: email.trim(),
      password
    });

  if (error) throw error;

  return data;
}

// 3. ĐĂNG XUẤT
export async function logoutUser() {
  const { error } = await supabase.auth.signOut();

  if (error) throw error;
}

// 4. LẤY TÀI KHOẢN ĐANG ĐĂNG NHẬP
export async function getCurrentUser() {
  const { data, error } =
    await supabase.auth.getUser();

  if (error) throw error;

  return data.user;
}

// 5. GỬI EMAIL KHÔI PHỤC MẬT KHẨU
export async function resetPassword(email) {
  const { data, error } =
    await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo:
         redirectTo:
            'https://pvloi2015-design.github.io/hsk-master/new-password.html'
      }
    );

  if (error) throw error;

  return data;
}

// 6. CẬP NHẬT MẬT KHẨU MỚI
export async function updatePassword(newPassword) {
  const { data, error } =
    await supabase.auth.updateUser({
      password: newPassword
    });

  if (error) throw error;

  return data;
}
