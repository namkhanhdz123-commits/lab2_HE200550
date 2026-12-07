import React from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { FaClock, FaTicketAlt } from "react-icons/fa";
import movieImage from "../lab2_datas/movies.png";

function MovieCard({ movie, quantity, onQuantityChange, onBuy }) {
  const soldOut = movie.availableTickets === 0;

  const money = (price) => new Intl.NumberFormat("vi-VN").format(price) + "₫";

  return (
    <Card className="movie-card h-100">
      <div className="poster-wrap">
        <Card.Img
          src={movieImage}
          alt={movie.name}
          className="movie-poster"
          onError={(e) => {
            e.target.src = { movieImage };
          }}
        />

        <Badge bg={soldOut ? "danger" : "success"} className="stock-badge">
          {soldOut ? "OUT OF STOCK" : movie.status}
        </Badge>
      </div>

      <Card.Body className="d-flex flex-column">
        <Card.Title className="movie-title">{movie.name}</Card.Title>

        <p className="movie-meta">{movie.genre}</p>

        <p className="movie-meta">
          <FaClock /> {movie.duration} minutes
        </p>

        <p className="movie-meta">Release: {movie.releaseDate}</p>

        <h5 className="movie-price">{money(movie.price)}</h5>

        <div className="stock-line">
          <span>Available Tickets:</span>
          <strong>{movie.availableTickets}</strong>
        </div>

        <div className="stock-line">
          <span>Sold Tickets:</span>
          <strong>{movie.soldTickets}</strong>
        </div>

        <div className="mt-auto">
          <label className="quantity-label">Ticket Quantity</label>

          <input
            type="number"
            className="form-control"
            min="1"
            max={movie.availableTickets}
            value={quantity}
            disabled={soldOut}
            onChange={(e) => onQuantityChange(movie.id, e.target.value)}
          />

          <Button
            className="buy-button w-100 mt-3"
            disabled={
              soldOut || quantity < 1 || quantity > movie.availableTickets
            }
            onClick={() => onBuy(movie.id)}
          >
            <FaTicketAlt className="me-2" />

            {soldOut ? "Sold Out" : "Buy Ticket"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
