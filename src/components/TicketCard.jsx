const statusColors = {
  open: 'bg-green-100',
  in_progress: 'bg-amber-100',
  closed: 'bg-gray-200'
};

const TicketCard = ({ ticket, onEdit, onDelete }) => {
  return (
    <div className={`card p-4 rounded shadow ${statusColors[ticket.status]}`}>
      <h2 className="font-bold">{ticket.title}</h2>
      {ticket.description && <p className="mt-1">{ticket.description}</p>}
      <p className="mt-1">Status: {ticket.status}</p>
      <div className="flex gap-2 mt-2">
        <button onClick={() => onEdit(ticket)} className="bg-yellow-500 px-2 py-1 rounded">Edit</button>
        <button onClick={() => onDelete(ticket.id)} className="bg-red-500 px-2 py-1 rounded">Delete</button>
      </div>
    </div>
  );
};

export default TicketCard;
