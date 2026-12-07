import React, { useState, useEffect } from "react";

import { Container, Alert } from "react-bootstrap";

import Header from "./components/Header";
import PromotionBanner from "./components/Banner";
import MovieCard from "./components/MovieCard";
import MyTickets from "./components/MyTickets";
import Footer from "./components/Footer";

import moviesData from "./lab2_datas/movies";

function App() {
  // Movie data
  const [movies, setMovies] = useState(moviesData);

  // Ticket quantity
  const [quantities, setQuantities] = useState(
    Object.fromEntries(moviesData.map((movie) => [movie.id, 1])),
  );

  // Purchased tickets
  const [tickets, setTickets] = useState([]);

  // Notification
  const [notice, setNotice] = useState("");

  // Automatically hide notification
  useEffect(() => {
    if (!notice) return;

    const timer = setTimeout(() => {
      setNotice("");
    }, 3500);

    return () => clearTimeout(timer);
  }, [notice]);

  // Handle ticket quantity
  const handleQuantityChange = (movieId, value) => {
    const movie = movies.find((item) => item.id === movieId);

    const quantity = Number(value);

    if (value === "") {
      setQuantities((current) => ({
        ...current,
        [movieId]: "",
      }));
      return;
    }

    if (!Number.isInteger(quantity)) return;

    setQuantities((current) => ({
      ...current,
      [movieId]: Math.max(1, Math.min(quantity, movie.availableTickets)),
    }));
  };

  // Buy Ticket
  const handleBuy = (movieId) => {
    const movie = movies.find((item) => item.id === movieId);

    const quantity = Number(quantities[movieId]);

    // Validate ticket quantity
    if (
      !movie ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > movie.availableTickets
    ) {
      setNotice("Invalid ticket quantity!");
      return;
    }

    // Update movie inventory
    setMovies((current) =>
      current.map((item) => {
        if (item.id !== movieId) {
          return item;
        }

        const available = item.availableTickets - quantity;

        return {
          ...item,

          availableTickets: available,

          soldTickets: item.soldTickets + quantity,

          status: available === 0 ? "OUT OF STOCK" : item.status,
        };
      }),
    );

    // Update My Tickets
    setTickets((current) => {
      const existing = current.find((ticket) => ticket.movieId === movieId);

      if (existing) {
        return current.map((ticket) =>
          ticket.movieId === movieId
            ? {
                ...ticket,
                quantity: ticket.quantity + quantity,
              }
            : ticket,
        );
      }

      return [
        ...current,
        {
          movieId: movie.id,
          movieName: movie.name,
          quantity: quantity,
          price: movie.price,
        },
      ];
    });

    // Reset quantity
    setQuantities((current) => ({
      ...current,
      [movieId]: 1,
    }));

    // Show notification
    setNotice(
      `Successfully purchased ${quantity} ticket(s) for ${movie.name}!`,
    );
  };

  return (
    <>
      {/* Header */}
      <Header />

      {/* Promotional Banner */}
      <PromotionBanner />

      <main>
        {/* Notification */}
        {notice && (
          <Container className="pt-3">
            <Alert
              variant={
                notice.startsWith("Successfully") ? "success" : "warning"
              }
            >
              {notice}
            </Alert>
          </Container>
        )}

        {/* Movie List */}
        <section id="movies" className="content-section">
          <Container>
            <div className="section-heading">
              <div>
                <h2>Movies</h2>

                <p>Choose your favorite movie and book your tickets.</p>
              </div>

              <a href="#my-tickets">View My Tickets →</a>
            </div>

            {/* Now Showing */}
            <div id="now-showing">
              <h3 className="mb-4">Now Showing</h3>

              <div className="row g-4">
                {movies
                  .filter((movie) => movie.status !== "Coming Soon")
                  .map((movie) => (
                    <div className="col-12 col-sm-6 col-lg-4" key={movie.id}>
                      <MovieCard
                        movie={movie}
                        quantity={quantities[movie.id]}
                        onQuantityChange={handleQuantityChange}
                        onBuy={handleBuy}
                      />
                    </div>
                  ))}
              </div>
            </div>

            {/* Coming Soon */}
            <div id="coming-soon" className="coming-soon-section">
              <h3>Coming Soon</h3>

              {movies.filter((movie) => movie.status === "Coming Soon")
                .length === 0 ? (
                <p>No upcoming movies at the moment.</p>
              ) : (
                <div className="row g-4">
                  {movies
                    .filter((movie) => movie.status === "Coming Soon")
                    .map((movie) => (
                      <div className="col-md-4" key={movie.id}>
                        <MovieCard
                          movie={movie}
                          quantity={1}
                          onQuantityChange={() => {}}
                          onBuy={() => {}}
                        />
                      </div>
                    ))}
                </div>
              )}
            </div>
          </Container>
        </section>

        {/* My Tickets */}
        <section className="tickets-background">
          <Container>
            <MyTickets tickets={tickets} />
          </Container>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
