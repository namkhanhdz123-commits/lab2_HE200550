import React from "react";
import { Table } from "react-bootstrap";
import { FaTicketAlt } from "react-icons/fa";

function MyTickets({ tickets }) {
  const money = (price) => new Intl.NumberFormat("vi-VN").format(price) + "₫";

  const total = tickets.reduce(
    (sum, ticket) => sum + ticket.quantity * ticket.price,
    0,
  );

  return (
    <section id="my-tickets" className="content-section">
      <div className="section-heading">
        <div>
          <h2>My Tickets</h2>
          <p>Your purchased movie tickets</p>
        </div>
      </div>

      {tickets.length === 0 ? (
        <div className="empty-state">
          <FaTicketAlt />

          <h5>No tickets yet</h5>

          <p>Your purchased tickets will appear here.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <Table hover className="ticket-table">
            <thead>
              <tr>
                <th>Movie Name</th>
                <th>Ticket Quantity</th>
                <th>Ticket Price</th>
                <th>Total Price</th>
              </tr>
            </thead>

            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.movieId}>
                  <td>{ticket.movieName}</td>

                  <td>{ticket.quantity}</td>

                  <td>{money(ticket.price)}</td>

                  <td>{money(ticket.quantity * ticket.price)}</td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr>
                <td colSpan="3" className="text-end">
                  Grand Total
                </td>

                <td>{money(total)}</td>
              </tr>
            </tfoot>
          </Table>
        </div>
      )}
    </section>
  );
}

export default MyTickets;
