import React from "react";

export const YouTubeForm = () => {
  return (
    <div className="container">
      <div className="form-container">
        <h2>YouTube Form</h2>
        <form>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Enter your name"/>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Enter your email"/>
          </div>

          <div className="form-group">
            <label htmlFor="channel">Channel</label>
            <input type="text" id="channel" name="channel" placeholder="Enter your channel name"/>
          </div>

          <button type="submit">Submit</button>
        </form>

      </div>
    </div>
  );
};
