import { Database } from "@/types/supabase"
import { SupabaseClient } from "@supabase/supabase-js"

export interface NotificationInput {
  userId: string
  type: string
  title: string
  message: string
  matchId?: string
  link?: string
}

export async function createNotification(
  supabase: SupabaseClient<Database>,
  notification: NotificationInput
): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase.from("notifications").insert({
      user_id: notification.userId,
      type: notification.type,
      title: notification.title,
      message: notification.message,
      match_id: notification.matchId,
      link: notification.link,
    })

    if (error) {
      console.error("Create notification error:", error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error("Create notification error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

export async function createBulkNotifications(
  supabase: SupabaseClient<Database>,
  notifications: NotificationInput[]
): Promise<{ success: boolean; error?: string }> {
  try {
    const records = notifications.map((n) => ({
      user_id: n.userId,
      type: n.type,
      title: n.title,
      message: n.message,
      match_id: n.matchId,
      link: n.link,
    }))

    const { error } = await supabase.from("notifications").insert(records)

    if (error) {
      console.error("Create bulk notifications error:", error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error("Create bulk notifications error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}
