export default function ServiceCard({ service, onBook, canBook = false }) {
  return (
    <article className="card service-card">
      {service.imageUrl && <img src={service.imageUrl} alt={service.title} className="service-image" />}
      <div className="card-body">
        <h3>{service.title}</h3>
        <p className="badge">{service.category}</p>
        <p>{service.description}</p>
        <p>
          <strong>${service.price}</strong>
        </p>
        <p>
          Rating: {service.avgRating || 0} ({service.ratingsCount || 0} reviews)
        </p>
        {canBook && (
          <button onClick={() => onBook(service)} type="button">
            Book Service
          </button>
        )}
      </div>
    </article>
  );
}
