// lib/uploadToSupabase.ts
import { createClient } from "@supabase/supabase-js";
import { RcFile } from "antd/es/upload";
import { message } from "antd";

const supabaseUrl = "https://ztxuemfkctluybbmkrzi.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0eHVlbWZrY3RsdXliYm1rcnppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI0Mjg3NTcsImV4cCI6MjA2ODAwNDc1N30.mbcGEjWNxVFqnyffUKvoUAR_NHE7BgQptIXW1eUmx54"

export const supabase = createClient(supabaseUrl, supabaseKey)

export async function uploadToSupabase(
  file: RcFile,
  bucketName: string,
  folderName: string
): Promise<string> {
  try {
    // Buat nama unik
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random()
      .toString(36)
      .substring(2)}.${fileExt}`;
    const filePath = `${folderName}/${fileName}`;

    // Upload ke Supabase
    const { error } = await supabase.storage
      .from(bucketName)
      .upload(filePath, file, {
        contentType: file.type,
        upsert: false
      });

    if (error) throw error;

    // Ambil public URL
    const { data } = supabase.storage.from(bucketName).getPublicUrl(filePath);
    const imageUrl = data.publicUrl;

    message.success(`Gambar ${file.name} berhasil diupload ke Supabase!`);
    return imageUrl;
  } catch (err) {
    console.error("Upload error:", err);
    message.error(`Gagal mengupload gambar ${file.name} ke Supabase`);
    throw err;
  }
}
