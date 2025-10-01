import { Cardtype } from "../page";

export const Card = (props: { card: Cardtype }) => {
  const { card } = props;
  return (
    <div className="card">
      <h2>Name: {card.name}</h2>
      <p>Age: {card.age}</p>
      <p>Phone number: {card.number}</p>
      <p>Email: {card.email}</p>
    </div>
  );
};
