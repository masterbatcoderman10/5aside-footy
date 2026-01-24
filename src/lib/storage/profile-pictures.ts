import { supabaseClient } from "@/lib/supabase/client"
import { MAX_FILE_SIZE, isValidImageType } from "@/lib/validation/file"

const BUCKET_NAME = "avatars"

interface UploadResult {
  url: string
  error?: never
}

interface UploadError {
  url?: never
  error: string
}

export async function uploadProfilePicture(
  userId: string,
  file: File
): Promise<UploadResult | UploadError> {
  // Validate file size
  if (file.size > MAX_FILE_SIZE) {
    return { error: "File size must be less than 5MB" }
  }

  // Validate file type
  if (!isValidImageType(file.type)) {
    return { error: "File must be a JPEG, PNG, or WebP image" }
  }

  const supabase = supabaseClient()
  const fileExt = file.name.split(".").pop()?.toLowerCase() ?? "jpg"
  const fileName = `${userId}/${Date.now()}.${fileExt}`

  const { error: uploadError } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(fileName, file, {
      cacheControl: "3600",
      contentType: file.type || "image/jpeg",
      upsert: true,
    })

  if (uploadError) {
    if (uploadError.message === "Bad Request") {
      return { error: "Upload failed. Please try a smaller image or a different file type." }
    }
    return { error: uploadError.message }
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKET_NAME).getPublicUrl(fileName)

  return { url: publicUrl }
}

export async function deleteProfilePicture(
  userId: string,
  fileName: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = supabaseClient()
  const filePath = `${userId}/${fileName}`

  const { error } = await supabase.storage.from(BUCKET_NAME).remove([filePath])

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true }
}

export async function deleteProfilePictureByPath(
  filePath: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = supabaseClient()

  const { error } = await supabase.storage.from(BUCKET_NAME).remove([filePath])

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true }
}
