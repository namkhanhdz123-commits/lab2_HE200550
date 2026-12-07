import React from "react";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h4>CINEMA TICKET</h4>
            <p>Movie nights start here.</p>
          </div>

          <div className="col-md-4">
            <h5>Student Information</h5>

            <p>Student Name: Your Name</p>
            <p>Student ID: Your ID</p>
            <p>Class Name: Your Class</p>
            <p>Email: your.email@example.com</p>
          </div>

          <div className="col-md-4">
            <h5>Website Information</h5>

            <p>Website: CINEMA TICKET</p>
            <p>Contact: cinema@example.com</p>
            <p>© 2026 All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
