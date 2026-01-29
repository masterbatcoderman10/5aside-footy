"use client"

import * as React from "react"

import { Button } from "@/components/atoms/button"
import { Card, CardContent } from "@/components/atoms/card"
import { Icon } from "@/components/atoms/icon"
import { Input } from "@/components/atoms/input"
import { Spinner } from "@/components/atoms/spinner"
import { Switch } from "@/components/atoms/switch"
import { Typography } from "@/components/atoms/typography"
import { Plus } from "@/components/atoms/icons"
import { ErrorMessage } from "@/components/molecules/error-message"
import { VenueListItem } from "@/components/molecules/venue-list-item"
import type { Venue } from "@/types/venue"

interface VenueManagementListProps {
  venues: Venue[]
  isLoading: boolean
  error?: string | null
  searchValue: string
  onSearchChange: (value: string) => void
  showInactive: boolean
  onToggleInactive: (value: boolean) => void
  onAddVenue: () => void
  onEditVenue: (venue: Venue) => void
  onToggleActive: (venue: Venue, nextActive: boolean) => void
  isMutating?: boolean
}

export function VenueManagementList({
  venues,
  isLoading,
  error,
  searchValue,
  onSearchChange,
  showInactive,
  onToggleInactive,
  onAddVenue,
  onEditVenue,
  onToggleActive,
  isMutating = false,
}: VenueManagementListProps) {
  const toggleId = React.useId()
  const filteredVenues = React.useMemo(() => {
    const query = searchValue.trim().toLowerCase()

    return venues.filter((venue) => {
      if (!showInactive && !venue.isActive) return false
      if (!query) return true

      const nameMatch = venue.name.toLowerCase().includes(query)
      const locationMatch = venue.location?.toLowerCase().includes(query)
      return nameMatch || Boolean(locationMatch)
    })
  }, [venues, searchValue, showInactive])

  return (
    <Card className="border border-border bg-card">
      <CardContent className="space-y-6 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="space-y-1">
            <Typography variant="h2">Venues</Typography>
            <Typography variant="caption" className="text-muted-foreground">
              Manage match locations and activation status.
            </Typography>
          </div>
          <Button onClick={onAddVenue} className="gap-2 self-start">
            <Icon icon={Plus} size="sm" />
            Add venue
          </Button>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <Input
            placeholder="Search by venue name or location..."
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            className="md:max-w-sm"
          />
          <div className="flex items-center gap-2">
            <Switch
              checked={showInactive}
              onCheckedChange={onToggleInactive}
              aria-labelledby={toggleId}
            />
            <Typography id={toggleId} variant="caption" className="text-muted-foreground">
              Show inactive
            </Typography>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <ErrorMessage message={error} />
        ) : filteredVenues.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center">
            <Typography variant="h4">No venues found</Typography>
            <Typography variant="caption" className="text-muted-foreground">
              {searchValue
                ? "Try a different search or clear the filters."
                : "Add a venue to get started."}
            </Typography>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredVenues.map((venue) => (
              <VenueListItem
                key={venue.id}
                name={venue.name}
                location={venue.location}
                isActive={venue.isActive}
                onEdit={() => onEditVenue(venue)}
                onToggleActive={(nextActive) => onToggleActive(venue, nextActive)}
                isMutating={isMutating}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
