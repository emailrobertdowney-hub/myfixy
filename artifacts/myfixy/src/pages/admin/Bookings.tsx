import { useState } from "react"
import { useAdminGetBookings, useAdminUpdateBooking } from "@workspace/api-client-react"
import { useQueryClient } from "@tanstack/react-query"
import { format } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function AdminBookings() {
  const { data: bookings, isLoading } = useAdminGetBookings()
  const { mutateAsync: updateStatus } = useAdminUpdateBooking()
  const queryClient = useQueryClient()
  const [updatingId, setUpdatingId] = useState<number | null>(null)

  const handleStatusChange = async (id: number, status: string) => {
    setUpdatingId(id)
    try {
      await updateStatus({ id, data: { status } })
      queryClient.invalidateQueries({ queryKey: [`/api/admin/bookings`] })
    } finally {
      setUpdatingId(null)
    }
  }

  if (isLoading) return <div className="animate-pulse h-96 bg-muted/30 rounded-2xl" />

  return (
    <div>
      <h1 className="text-3xl font-display font-bold text-foreground mb-8">Booking Requests</h1>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground">Client</TableHead>
              <TableHead className="text-muted-foreground">Service</TableHead>
              <TableHead className="text-muted-foreground">Budget / Timeline</TableHead>
              <TableHead className="text-muted-foreground">Date</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-muted-foreground text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings?.map(booking => (
              <TableRow key={booking.id} className="border-border hover:bg-muted/30">
                <TableCell>
                  <p className="font-medium text-foreground">{booking.customerName}</p>
                  <p className="text-xs text-muted-foreground">{booking.email}</p>
                  <p className="text-xs text-muted-foreground">{booking.company}</p>
                </TableCell>
                <TableCell className="text-foreground">{booking.serviceName || `Service ID: ${booking.serviceId}`}</TableCell>
                <TableCell>
                  <p className="text-sm text-foreground">{booking.budget}</p>
                  <p className="text-xs text-muted-foreground">{booking.timeline}</p>
                </TableCell>
                <TableCell className="text-foreground">
                  {format(new Date(booking.createdAt), 'MMM dd, yyyy')}
                </TableCell>
                <TableCell>
                  <Badge variant={
                    booking.status === 'pending' ? 'outline' :
                    booking.status === 'completed' ? 'default' : 'secondary'
                  }>
                    {booking.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <select
                    value={booking.status}
                    onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                    disabled={updatingId === booking.id}
                    className="bg-background border border-border rounded-md px-2 py-1 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </TableCell>
              </TableRow>
            ))}
            {bookings?.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No bookings found</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
