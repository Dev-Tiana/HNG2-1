import { useState, useEffect } from 'react';
import { getTickets, createTicket, updateTicket, deleteTicket } from '../utils/ticketService';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const Tickets = () => {
  const [tickets, setTickets] = useState([]);
  const [editing, setEditing] = useState(null);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    setTickets(getTickets());
  }, []);

  const onSubmit = (data) => {
    if (editing) {
      setTickets(updateTicket(editing.id, data));
      toast.success('Ticket updated!');
      setEditing(null);
    } else {
      setTickets(createTicket(data));
      toast.success('Ticket created!');
    }
    reset();
  };

  const handleEdit = (ticket) => {
    setEditing(ticket);
    reset(ticket);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      setTickets(deleteTicket(id));
      toast.success('Ticket deleted!');
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Ticket Management</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input {...register('title', { required: 'Title is required' })} placeholder="Title" className="p-2 border rounded"/>
        {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}

        <input {...register('status', { required: 'Status is required', validate: v => ['open','in_progress','closed'].includes(v) || 'Invalid status' })} placeholder="Status (open, in_progress, closed)" className="p-2 border rounded"/>
        {errors.status && <p className="text-red-500 text-sm">{errors.status.message}</p>}

        <input {...register('description')} placeholder="Description" className="p-2 border rounded"/>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{editing ? 'Update' : 'Create'}</button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tickets.map(ticket => (
          <div key={ticket.id} className={`card p-4 rounded shadow ${ticket.status==='open'?'bg-green-100':ticket.status==='in_progress'?'bg-amber-100':'bg-gray-200'}`}>
            <h2 className="font-bold">{ticket.title}</h2>
            <p>{ticket.description}</p>
            <p>Status: {ticket.status}</p>
            <div className="flex gap-2 mt-2">
              <button onClick={() => handleEdit(ticket)} className="bg-yellow-500 px-2 py-1 rounded">Edit</button>
              <button onClick={() => handleDelete(ticket.id)} className="bg-red-500 px-2 py-1 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tickets;
