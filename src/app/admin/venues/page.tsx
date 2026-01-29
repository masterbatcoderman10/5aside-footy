"use client"

import * as React from "react"
import { useQueryClient } from "@tanstack/react-query"

import { Button } from "@/components/atoms/button"
import { FormField } from "@/components/molecules/form-field"
import { ConfirmationDialog } from "@/components/molecules/confirmation-dialog"
import { VenueManagementList } from "@/components/organisms/venue-management-list"
import { useToast } from "@/components/organisms/toast-provider"
import { DashboardLayout, SuperAdminGuard, ModalLayout } from "@/components/templates"
import { useVenues } from "@/hooks/use-venues"
import { supabaseClient } from "@/lib/supabase/client"
import type { Venue } from "@/types/venue"

export default function AdminVenuesPage() {
  const { venues, isLoading, error } = useVenues()
  const { showToast } = useToast()
  const queryClient = useQueryClient()

  const [searchValue, setSearchValue] = React.useState("")
  const [showInactive, setShowInactive] = React.useState(false)

  const [addOpen, setAddOpen] = React.useState(false)
  const [addName, setAddName] = React.useState("")
  const [addLocation, setAddLocation] = React.useState("")
  const [addError, setAddError] = React.useState<string | undefined>()
  const [isAdding, setIsAdding] = React.useState(false)

  const [editOpen, setEditOpen] = React.useState(false)
  const [editVenue, setEditVenue] = React.useState<Venue | null>(null)
  const [editName, setEditName] = React.useState("")
  const [editLocation, setEditLocation] = React.useState("")
  const [editError, setEditError] = React.useState<string | undefined>()
  const [isEditing, setIsEditing] = React.useState(false)

  const [toggleTarget, setToggleTarget] = React.useState<{
    venue: Venue
    nextActive: boolean
  } | null>(null)
  const [isToggling, setIsToggling] = React.useState(false)

  const refreshVenues = React.useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["venues"] })
  }, [queryClient])

  const openAddModal = () => {
    setAddName("")
    setAddLocation("")
    setAddError(undefined)
    setAddOpen(true)
  }

  const openEditModal = (venue: Venue) => {
    setEditVenue(venue)
    setEditName(venue.name)
    setEditLocation(venue.location ?? "")
    setEditError(undefined)
    setEditOpen(true)
  }

  const handleAddVenue = async () => {
    const trimmedName = addName.trim()
    if (trimmedName.length < 2) {
      setAddError("Venue name must be at least 2 characters.")
      return
    }

    setIsAdding(true)
    setAddError(undefined)

    const supabase = supabaseClient()
    const { error: addError } = await supabase.from("venues").insert({
      name: trimmedName,
      location: addLocation.trim() ? addLocation.trim() : null,
    })

    if (addError) {
      setAddError("Unable to add venue right now.")
      showToast({ message: addError.message, variant: "error" })
      setIsAdding(false)
      return
    }

    showToast({ message: "Venue added.", variant: "success" })
    setIsAdding(false)
    setAddOpen(false)
    refreshVenues()
  }

  const handleEditVenue = async () => {
    if (!editVenue) return
    const trimmedName = editName.trim()
    if (trimmedName.length < 2) {
      setEditError("Venue name must be at least 2 characters.")
      return
    }

    setIsEditing(true)
    setEditError(undefined)

    const supabase = supabaseClient()
    const { error: updateError } = await supabase
      .from("venues")
      .update({
        name: trimmedName,
        location: editLocation.trim() ? editLocation.trim() : null,
      })
      .eq("id", editVenue.id)

    if (updateError) {
      showToast({ message: updateError.message, variant: "error" })
      setIsEditing(false)
      return
    }

    showToast({ message: "Venue updated.", variant: "success" })
    setIsEditing(false)
    setEditOpen(false)
    setEditVenue(null)
    refreshVenues()
  }

  const updateVenueStatus = async (venue: Venue, nextActive: boolean) => {
    setIsToggling(true)

    const supabase = supabaseClient()
    const { error: toggleError } = await supabase
      .from("venues")
      .update({
        is_active: nextActive,
        deactivated_at: nextActive ? null : new Date().toISOString(),
      })
      .eq("id", venue.id)

    if (toggleError) {
      showToast({ message: toggleError.message, variant: "error" })
      setIsToggling(false)
      return
    }

    showToast({
      message: nextActive ? "Venue reactivated." : "Venue deactivated.",
      variant: "success",
    })
    setIsToggling(false)
    setToggleTarget(null)
    refreshVenues()
  }

  const handleToggleActive = (venue: Venue, nextActive: boolean) => {
    if (!nextActive) {
      setToggleTarget({ venue, nextActive })
      return
    }

    updateVenueStatus(venue, nextActive)
  }

  const handleConfirmDeactivate = () => {
    if (!toggleTarget) return
    updateVenueStatus(toggleTarget.venue, false)
  }

  return (
    <SuperAdminGuard>
      <DashboardLayout>
        <VenueManagementList
          venues={venues}
          isLoading={isLoading}
          error={error instanceof Error ? error.message : error ? String(error) : null}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          showInactive={showInactive}
          onToggleInactive={setShowInactive}
          onAddVenue={openAddModal}
          onEditVenue={openEditModal}
          onToggleActive={handleToggleActive}
          isMutating={isAdding || isEditing || isToggling}
        />

        <ModalLayout
          isOpen={addOpen}
          onClose={() => setAddOpen(false)}
          title="Add venue"
          description="Add a new venue for match scheduling."
          footer={
            <>
              <Button variant="ghost" onClick={() => setAddOpen(false)} disabled={isAdding}>
                Cancel
              </Button>
              <Button onClick={handleAddVenue} disabled={isAdding}>
                {isAdding ? "Adding..." : "Add venue"}
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <FormField
              label="Venue name"
              required
              error={addError}
              inputProps={{
                value: addName,
                onChange: (event) => setAddName(event.target.value),
                placeholder: "Enter venue name",
                maxLength: 255,
              }}
            />
            <FormField
              label="Location"
              inputProps={{
                value: addLocation,
                onChange: (event) => setAddLocation(event.target.value),
                placeholder: "Optional location or address",
              }}
            />
          </div>
        </ModalLayout>

        <ModalLayout
          isOpen={editOpen}
          onClose={() => {
            setEditOpen(false)
            setEditVenue(null)
          }}
          title="Edit venue"
          description="Update venue details."
          footer={
            <>
              <Button variant="ghost" onClick={() => setEditOpen(false)} disabled={isEditing}>
                Cancel
              </Button>
              <Button onClick={handleEditVenue} disabled={isEditing}>
                {isEditing ? "Saving..." : "Save changes"}
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <FormField
              label="Venue name"
              required
              error={editError}
              inputProps={{
                value: editName,
                onChange: (event) => setEditName(event.target.value),
                placeholder: "Enter venue name",
                maxLength: 255,
              }}
            />
            <FormField
              label="Location"
              inputProps={{
                value: editLocation,
                onChange: (event) => setEditLocation(event.target.value),
                placeholder: "Optional location or address",
              }}
            />
          </div>
        </ModalLayout>

        <ConfirmationDialog
          open={toggleTarget?.nextActive === false}
          onOpenChange={(open) => {
            if (!open) setToggleTarget(null)
          }}
          title="Deactivate venue"
          message="Deactivated venues are hidden from match recording. You can reactivate them anytime."
          confirmText="Deactivate"
          cancelText="Cancel"
          variant="destructive"
          onConfirm={handleConfirmDeactivate}
          isConfirming={isToggling}
        />
      </DashboardLayout>
    </SuperAdminGuard>
  )
}
