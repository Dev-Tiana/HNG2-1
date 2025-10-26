import { v4 as uuidv4 } from 'uuid';

const TICKET_KEY = 'ticketapp_tickets';

export const getTickets = () => {
  return JSON.parse(localStorage.getItem(TICKET_KEY)) || [];
};

export const saveTickets = (tickets) => {
  localStorage.setItem(TICKET_KEY, JSON.stringify(tickets));
};

export const createTicket = (ticket) => {
  const tickets = getTickets();
  tickets.push({ ...ticket, id: uuidv4(), created_at: new Date(), updated_at: new Date() });
  saveTickets(tickets);
  return tickets;
};

export const updateTicket = (id, updated) => {
  const tickets = getTickets().map(t => t.id === id ? { ...t, ...updated, updated_at: new Date() } : t);
  saveTickets(tickets);
  return tickets;
};

export const deleteTicket = (id) => {
  const tickets = getTickets().filter(t => t.id !== id);
  saveTickets(tickets);
  return tickets;
};
