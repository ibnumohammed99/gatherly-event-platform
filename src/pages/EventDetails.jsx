import { useParams } from "react-router-dom";

function EventDetails() {
  const { id } = useParams();

  return (
    <section>
      <h1>Event Details</h1>
      <p>Event ID: {id}</p>
    </section>
  );
}

export default EventDetails;
