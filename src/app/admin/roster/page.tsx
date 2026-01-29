"use client"

import * as React from "react"
import { useQueryClient } from "@tanstack/react-query"

import { Button } from "@/components/atoms/button"
import { Select, type SelectOption } from "@/components/atoms/select"
import { Typography } from "@/components/atoms/typography"
import { FormField } from "@/components/molecules/form-field"
import { RosterManagementList } from "@/components/organisms/roster-management-list"
import { useToast } from "@/components/organisms/toast-provider"
import { AdminGuard, DashboardLayout, ModalLayout } from "@/components/templates"
import { useRosterPlayers } from "@/hooks/use-roster-players"
import { supabaseClient } from "@/lib/supabase/client"
import type { PreferredFooting, RosterPlayer } from "@/types/roster"

const footingOptions: SelectOption[] = [
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
  { value: "both", label: "Both" },
]

function formatPreferredFooting(value: string | null) {
  if (!value) return ""
  return value
}

export default function AdminRosterPage() {
  const { players, isLoading, error } = useRosterPlayers()
  const { showToast } = useToast()
  const queryClient = useQueryClient()

  const [searchValue, setSearchValue] = React.useState("")
  const [showArchived, setShowArchived] = React.useState(false)

  const [addOpen, setAddOpen] = React.useState(false)
  const [addName, setAddName] = React.useState("")
  const [addError, setAddError] = React.useState<string | undefined>()
  const [isAdding, setIsAdding] = React.useState(false)

  const [editOpen, setEditOpen] = React.useState(false)
  const [editPlayer, setEditPlayer] = React.useState<RosterPlayer | null>(null)
  const [editName, setEditName] = React.useState("")
  const [editNickname, setEditNickname] = React.useState("")
  const [editFooting, setEditFooting] = React.useState<string>("")
  const [editJerseyNumber, setEditJerseyNumber] = React.useState("")
  const [editErrors, setEditErrors] = React.useState<{
    name?: string
    jerseyNumber?: string
  }>({})
  const [isEditing, setIsEditing] = React.useState(false)

  const [archiveOpen, setArchiveOpen] = React.useState(false)
  const [archivePlayer, setArchivePlayer] = React.useState<RosterPlayer | null>(null)
  const [isArchiving, setIsArchiving] = React.useState(false)

  const footingId = React.useId()

  const resetAddForm = React.useCallback(() => {
    setAddName("")
    setAddError(undefined)
  }, [])

  const resetEditForm = React.useCallback((player: RosterPlayer | null) => {
    if (!player) return
    setEditName(player.name)
    setEditNickname(player.nickname ?? "")
    setEditFooting(formatPreferredFooting(player.preferredFooting))
    setEditJerseyNumber(player.jerseyNumber ? String(player.jerseyNumber) : "")
    setEditErrors({})
  }, [])

  const refreshRoster = React.useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["rosterPlayers"] })
  }, [queryClient])

  const openAddModal = () => {
    resetAddForm()
    setAddOpen(true)
  }

  const openEditModal = (player: RosterPlayer) => {
    setEditPlayer(player)
    resetEditForm(player)
    setEditOpen(true)
  }

  const openArchiveModal = (player: RosterPlayer) => {
    setArchivePlayer(player)
    setArchiveOpen(true)
  }

  const handleAddPlayer = async () => {
    const trimmedName = addName.trim()
    if (trimmedName.length < 2) {
      setAddError("Player name must be at least 2 characters.")
      return
    }

    setIsAdding(true)
    setAddError(undefined)

    const supabase = supabaseClient()
    const { error: addError } = await supabase.from("players").insert({
      name: trimmedName,
    })

    if (addError) {
      setAddError("Unable to add player right now.")
      showToast({ message: addError.message, variant: "error" })
      setIsAdding(false)
      return
    }

    showToast({ message: "Player added to roster.", variant: "success" })
    setIsAdding(false)
    setAddOpen(false)
    resetAddForm()
    refreshRoster()
  }

  const checkJerseyUnique = async (jerseyNumber: number, currentPlayerId: string) => {
    const supabase = supabaseClient()
    const { data, error: jerseyError } = await supabase
      .from("players")
      .select("id")
      .eq("jersey_number", jerseyNumber)
      .eq("is_archived", false)
      .maybeSingle()

    if (jerseyError) {
      showToast({
        message: `Unable to validate jersey number: ${jerseyError.message}`,
        variant: "error",
      })
      return false
    }

    if (data && String(data.id) !== currentPlayerId) {
      return false
    }

    return true
  }

  const handleEditPlayer = async () => {
    if (!editPlayer) return
    const trimmedName = editName.trim()
    if (trimmedName.length < 2) {
      setEditErrors((prev) => ({ ...prev, name: "Player name must be at least 2 characters." }))
      return
    }

    const nextErrors: typeof editErrors = {}
    let jerseyNumber: number | null = null

    const trimmedJersey = editJerseyNumber.trim()

    if (trimmedJersey) {
      const parsed = Number(trimmedJersey)
      if (Number.isNaN(parsed) || parsed < 1 || parsed > 99) {
        nextErrors.jerseyNumber = "Jersey number must be between 1 and 99."
      } else {
        jerseyNumber = parsed
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setEditErrors(nextErrors)
      return
    }

    if (jerseyNumber !== null) {
      const isUnique = await checkJerseyUnique(jerseyNumber, editPlayer.id)
      if (!isUnique) {
        setEditErrors({ jerseyNumber: "This jersey number is already taken." })
        return
      }
    }

    setIsEditing(true)
    setEditErrors({})

    const supabase = supabaseClient()
    const updates: Record<string, unknown> = {
      name: trimmedName,
      nickname: editNickname.trim() ? editNickname.trim() : null,
      preferred_footing: editFooting ? (editFooting as PreferredFooting) : null,
      jersey_number: jerseyNumber,
    }

    const { error: updateError } = await supabase
      .from("players")
      .update(updates)
      .eq("id", editPlayer.id)

    if (updateError) {
      if (updateError.code === "23505" && updateError.details?.includes("jersey_number")) {
        setEditErrors({ jerseyNumber: "This jersey number is already taken." })
      } else {
        showToast({ message: updateError.message, variant: "error" })
      }
      setIsEditing(false)
      return
    }

    showToast({ message: "Player updated.", variant: "success" })
    setIsEditing(false)
    setEditOpen(false)
    setEditPlayer(null)
    refreshRoster()
  }

  const handleArchivePlayer = async () => {
    if (!archivePlayer) return
    setIsArchiving(true)

    const supabase = supabaseClient()
    const { error: archiveError } = await supabase
      .from("players")
      .update({ is_archived: true, archived_at: new Date().toISOString() })
      .eq("id", archivePlayer.id)

    if (archiveError) {
      showToast({ message: archiveError.message, variant: "error" })
      setIsArchiving(false)
      return
    }

    showToast({ message: "Player archived.", variant: "success" })
    setIsArchiving(false)
    setArchiveOpen(false)
    setArchivePlayer(null)
    refreshRoster()
  }

  return (
    <AdminGuard>
      <DashboardLayout>
        <RosterManagementList
          players={players}
          isLoading={isLoading}
          error={error instanceof Error ? error.message : error ? String(error) : null}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          showArchived={showArchived}
          onToggleArchived={setShowArchived}
          onAddPlayer={openAddModal}
          onEditPlayer={openEditModal}
          onArchivePlayer={openArchiveModal}
        />

        <ModalLayout
          isOpen={addOpen}
          onClose={() => {
            setAddOpen(false)
            resetAddForm()
          }}
          title="Add player"
          description="Add a new player to the roster."
          footer={
            <>
              <Button variant="ghost" onClick={() => setAddOpen(false)} disabled={isAdding}>
                Cancel
              </Button>
              <Button onClick={handleAddPlayer} disabled={isAdding}>
                {isAdding ? "Adding..." : "Add player"}
              </Button>
            </>
          }
        >
          <FormField
            label="Player name"
            required
            error={addError}
            inputProps={{
              value: addName,
              onChange: (event) => setAddName(event.target.value),
              placeholder: "Enter player name",
              maxLength: 255,
            }}
          />
        </ModalLayout>

        <ModalLayout
          isOpen={editOpen}
          onClose={() => {
            setEditOpen(false)
            setEditPlayer(null)
          }}
          title="Edit player"
          description="Update player details."
          footer={
            <>
              <Button variant="ghost" onClick={() => setEditOpen(false)} disabled={isEditing}>
                Cancel
              </Button>
              <Button onClick={handleEditPlayer} disabled={isEditing}>
                {isEditing ? "Saving..." : "Save changes"}
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <FormField
              label="Player name"
              required
              error={editErrors.name}
              inputProps={{
                value: editName,
                onChange: (event) => setEditName(event.target.value),
                placeholder: "Enter player name",
                maxLength: 255,
              }}
            />
            <FormField
              label="Nickname"
              inputProps={{
                value: editNickname,
                onChange: (event) => setEditNickname(event.target.value),
                placeholder: "Optional display name",
                maxLength: 100,
              }}
            />
            <div className="space-y-1.5">
              <Typography as="label" id={footingId} variant="caption" className="text-foreground">
                Preferred foot
              </Typography>
              <Select
                options={footingOptions}
                value={editFooting || undefined}
                placeholder="Select footing"
                onChange={setEditFooting}
                aria-labelledby={footingId}
              />
            </div>
            <FormField
              label="Jersey number"
              description="Optional - must be unique (1-99)"
              error={editErrors.jerseyNumber}
              inputProps={{
                type: "number",
                value: editJerseyNumber,
                onChange: (event) => setEditJerseyNumber(event.target.value),
                placeholder: "e.g. 10",
                min: 1,
                max: 99,
              }}
            />
          </div>
        </ModalLayout>

        <ModalLayout
          isOpen={archiveOpen}
          onClose={() => {
            setArchiveOpen(false)
            setArchivePlayer(null)
          }}
          title="Archive player"
          description='Archived players are hidden by default. Toggle "Show archived" to view them.'
          footer={
            <>
              <Button variant="ghost" onClick={() => setArchiveOpen(false)} disabled={isArchiving}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleArchivePlayer} disabled={isArchiving}>
                {isArchiving ? "Archiving..." : "Archive player"}
              </Button>
            </>
          }
        >
          <Typography variant="body">
            Are you sure you want to archive{" "}
            <span className="font-semibold text-foreground">
              {archivePlayer?.name ?? "this player"}
            </span>
            ? You can still view archived players with the toggle.
          </Typography>
        </ModalLayout>
      </DashboardLayout>
    </AdminGuard>
  )
}
