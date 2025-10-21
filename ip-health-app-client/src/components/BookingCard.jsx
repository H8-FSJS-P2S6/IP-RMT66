export default function BookingCard({ booking, onApprove, onDecline, onDone }) {
  return (
    <div className="card mb-2">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <h6 className="card-title">Doctor: {booking.Doctor?.name}</h6>
          <p className="card-text">
            Date: {new Date(booking.date).toLocaleDateString()} <br />
            Status: <span className="badge bg-info">{booking.status}</span>
          </p>
        </div>
        <div>
          {booking.status === "pending" && (
            <>
              {onApprove && <button className="btn btn-success btn-sm me-2" onClick={() => onApprove(booking.id)}>Approve</button>}
              {onDecline && <button className="btn btn-danger btn-sm" onClick={() => onDecline(booking.id)}>Decline</button>}
            </>
          )}
          {booking.status === "approved" && onDone && (
            <button className="btn btn-secondary btn-sm" onClick={() => onDone(booking.id)}>Mark Done</button>
          )}
        </div>
      </div>
    </div>
  );
}