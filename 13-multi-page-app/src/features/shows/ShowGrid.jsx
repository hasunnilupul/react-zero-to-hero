import ShowCard from './ShowCard.jsx';

export default function ShowGrid({ shows }) {
  return (
    <ul className="grid">
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} />
      ))}
    </ul>
  );
}
