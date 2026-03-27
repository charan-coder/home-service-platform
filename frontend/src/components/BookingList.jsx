export default function BookingList({ bookings, onStatusChange, isProvider = false }) {
  if (!bookings.length) return <p>No bookings yet.</p>;

  return (
    <div className="grid">
      {bookings.map((booking) => (
        <article className="card" key={booking.id}>
          <h4>{booking.serviceTitle}</h4>
          <p>
            {booking.date} @ {booking.time}
          </p>
          <p>{booking.address}</p>
          <p className="badge">Status: {booking.status}</p>
          {isProvider && (
            <div className="row wrap">
              {['accepted', 'completed', 'rejected'].map((nextStatus) => (
                <button key={nextStatus} type="button" onClick={() => onStatusChange(booking.id, nextStatus)}>
                  Mark {nextStatus}
                </button>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
